// Aurora / bento landing page (preview: website/landing.html).
// Every fact comes from the existing site (content.js, pages.js, home.js). Nothing invented:
// no fees, no testimonials, no faculty photos (initials are shown instead).
const fs = require('fs');
const path = require('path');
const { ACHIEVERS_2026 } = require('./content');
const shell = require('./shell');

const IMG = path.join(__dirname, '..', '..', 'website', 'images');
const HAS_CHAIRMAN_PHOTO = fs.existsSync(path.join(IMG, 'chairman.jpg'));
const TEL1 = 'tel:+918096651111', TEL2 = 'tel:+918096671111';
const MAP = 'https://www.google.com/maps/search/?api=1&query=Ramnagar+80+Feet+Road+Ayyappa+Swamy+Temple+Anantapur';

const ICONS = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
  brain: '<path d="M9.5 2a3 3 0 0 0-3 3 3 3 0 0 0-2.5 4.5A3.5 3.5 0 0 0 5 16a3 3 0 0 0 4.5 3.5V2zM14.5 2a3 3 0 0 1 3 3 3 3 0 0 1 2.5 4.5A3.5 3.5 0 0 1 19 16a3 3 0 0 1-4.5 3.5V2z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
};
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fmt = (n) => n.toLocaleString('en-IN');

const top4 = ACHIEVERS_2026.slice(0, 4);
const under1000 = ACHIEVERS_2026.filter((a) => a.rank < 1000).length;
// "G Sushal" -> "G. Sushal", as written in the brief
const dotName = (n) => n.replace(/^((?:[A-Z] )+)/, (m) => m.trim().split(' ').map((x) => x + '.').join(' ') + ' ');

const ONPAGE = { home: '#top', programs: '#programmes', why: '#why', gurus: '#gurus', results: '#results', admissions: '#admissions' };
const NAV = shell.NAV.map((n) => (ONPAGE[n.key] ? { ...n, href: ONPAGE[n.key] } : n));

const WHY = [
  ['users', 'Taught by IITians and NITians', 'The only institution in this region with IITians and NITians as full-time faculty: experienced educators with strong academic credentials.', 'wide'],
  ['user', 'A Mentor for Every Student', 'First in class or fiftieth, every student gets the same personal attention.', ''],
  ['chart', 'Tested Daily. Improved Daily.', 'Daily objective tests, fortnightly tests and surprise tests, each followed by feedback.', 'tall'],
  ['layers', 'Concepts First, Then Exam Practice', 'Conceptual understanding first, then exam-oriented practice for JEE Main, Advanced and NEET.', ''],
  ['book', 'Inter + Coaching, Under One Roof', 'MPC and BPC pathways run with Cognizant Junior College, alongside competitive exam preparation.', ''],
  ['heart', 'Parents Always in the Loop', 'Regular feedback and parent–teacher meetings at regular intervals.', ''],
];

const FAQ = [
  ['Which programmes does Cognizant offer?', 'M² (Meta Morph), a two-year programme integrated with Cognizant Junior College for students moving from Class 10 to Inter first year; PV (Pyrric Victors), one-year long-term NEET / JEE coaching for students who have passed Class 12; and E² (Eagle Eye), a teaching methodology to be introduced soon.'],
  ['Can students choose MPC or BPC?', 'Yes. In M², students can opt for MPC (towards JEE) or BPC (towards NEET).'],
  ['How does the Cognizant Admission Test work?', 'Admission to M² is through the Cognizant Admission Test (CAT). No admission to M² is taken without CAT. Send an enquiry and our team will share the test details.'],
  ['What is the CAT examination pattern?', 'A 75-minute objective test with 50 questions. JEE (MPC): Chemistry 15, Physics 15, Mathematics 20. NEET (BPC): Chemistry 15, Physics 15, Biology 15, Simple Mathematics 5. +4 for a correct answer, −1 for an incorrect one, 0 if not attempted.'],
  ['How does admission to PV work?', 'Direct admission after an assessment of the student’s previous result.'],
  ['How is student progress monitored?', 'Through daily objective tests, fortnightly and surprise tests, daily assignments and continuous assessment. Faculty diagnose each student’s strengths and weaknesses and give feedback, and parent–teacher meetings are held at regular intervals.'],
  ['What makes Cognizant different from other coaching institutes?', 'IITian and NITian full-time faculty, led by a Founder Chairman with 25 years of JEE coaching and more than 450 IITians to his record; one-on-one mentoring for every student; limited batch sizes; separate doubt-clearing sessions after class; and classroom-mode teaching where no phone is needed for studies.'],
];

const GURUS = [
  ['Mathematics', 'Vipin Kumar', 'VK', 'IIT Indore alumnus', 'M.Tech, MNNIT Allahabad · JEE Advanced 2013 topper'],
  ['Physics', 'Tapas Vaibhav', 'TV', 'IIT-ISM Dhanbad alumnus', 'JEE Advanced 2012 topper'],
  ['Chemistry', 'Sujit Kumar Giri', 'SG', 'NIT Rourkela alumnus', 'B.Tech & M.Tech · 5 years in JEE coaching'],
  ['Biology', 'Satya Prakash', 'SP', '250+ medicos mentored', 'M.Sc, Andhra University · 15 years at FIITJEE and ALLEN'],
];

const CAMPUS = [
  ['hitech-classroom.jpg', 'Air-conditioned classrooms', 'Hi-tech classrooms built for focused, interactive teaching.', 'feature', 900, 600],
  ['computer-lab.jpg', 'Computer-based testing lab', 'Computer-based test practice for students.', '', 320, 157],
  ['science-labs.jpg', 'Science laboratories', 'Hands-on practical work for Physics, Chemistry and Biology.', '', 275, 183],
  ['study-material.jpg', 'Dedicated study material', 'Comprehensive material prepared for JEE and NEET.', '', 318, 159],
  ['doubt-clarification.jpg', 'Doubt clarification sessions', 'Separate sessions after class with faculty.', '', 393, 128],
];

const PROGRAMMES = [
  { code: 'M²', name: 'Meta Morph', tag: 'After Class 10 · 2 years', live: true,
    points: ['Two-year integrated programme after Class 10', 'MPC for JEE preparation', 'BPC for NEET preparation', 'Integrated with Cognizant Junior College', 'Admission through the Cognizant Admission Test (CAT)'], href: 'meta-morph.html' },
  { code: 'PV', name: 'Pyrric Victors', tag: 'After Class 12 · 1 year', live: true,
    points: ['One-year long-term coaching after Class 12', 'Dedicated JEE and NEET preparation', 'Assessment-based admission'], href: 'pyrric-victors.html' },
  { code: 'E²', name: 'Eagle Eye', tag: 'Upcoming', live: false,
    points: ['An upcoming teaching methodology', 'Not open for admission yet', 'Call us for the latest news'], href: 'eagle-eye.html' },
];

function html() {
  const chairPhoto = HAS_CHAIRMAN_PHOTO
    ? '<img src="images/chairman.jpg" alt="Sri S. V. Ratnakar Prasad" width="160" height="160" loading="lazy" />'
    : '<span aria-hidden="true">SV</span>';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Cognizant – Institute for NEET and JEE, Anantapur</title>
  <meta name="description" content="Cognizant – Institute for NEET and JEE, Anantapur. JEE Advanced 2026 rank 201 and more, all from Anantapur. Founded by IIT Mathematics Professor S V Ratnakar Prasad." />
  <link rel="icon" href="images/favicon-32.jpg" sizes="32x32" />
  <link rel="apple-touch-icon" href="images/apple-touch-icon.jpg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  ${shell.headScript()}
  <link rel="stylesheet" href="shell.css" />
  <link rel="stylesheet" href="landing.css" />
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'Cognizant – Institute for NEET and JEE',
    telephone: ['+91 80966 51111', '+91 80966 71111'],
    address: { '@type': 'PostalAddress', streetAddress: 'Ramnagar 80 Feet Road, Near Ayyappaswamy Temple', addressLocality: 'Anantapur', addressRegion: 'Andhra Pradesh', addressCountry: 'IN' },
  })}</script>
</head>
<body id="top">
  <div class="aurora" aria-hidden="true"><span></span><span></span><span></span></div>
  <a class="sh-skip" href="#main">Skip to content</a>

  ${shell.header({ nav: NAV, active: 'home', home: '#top', enquire: '#enquire' })}

  <main id="main">
    <!-- 1. Hero -->
    <section class="hero wrap" id="hero" data-jump="Top">
      <div class="hero__copy">
        <p class="eyebrow">Institute for NEET &amp; JEE · Anantapur</p>
        <h1>Your IIT Dream. Your NEET Goal. <em>Your Future Starts at Cognizant.</em></h1>
        <p class="lead">IITian and NITian faculty, daily tests, and a mentor for every student. Everything you need for JEE and NEET, right here in Anantapur.</p>
        <div class="actions">
          <a class="btn btn--cta btn--lg" href="#enquire">Start Your Admission ${ic('arrow')}</a>
          <a class="btn btn--ghost btn--lg" href="#results">See Our Rankers</a>
        </div>
      </div>
      <div class="hero__visual hero__climb">
        <canvas id="heroClimb" role="img" aria-label="Animation: a student climbs the steps Class 10, Inter 1st year, Inter 2nd year and Exam ready, and reaches the IIT and NEET flags."></canvas>
      </div>
      <ul class="hero__facts">
        <li>${ic('check')}IITian and NITian faculty</li>
        <li><b class="data">25+</b> years of the Founder’s JEE mentoring experience</li>
        <li><b class="data">450+</b> IITians mentored by the Founder Chairman</li>
        <li>${ic('check')}Personalised student mentoring</li>
      </ul>
      <div class="hero__wall">
        <a class="wall card" href="#results" aria-label="JEE Advanced 2026 results: ${ACHIEVERS_2026.length} students from Anantapur. See results">
          <div class="wall__head">
            <p class="wall__kicker">JEE Advanced 2026 results</p>
            <p class="wall__title">${ACHIEVERS_2026.length} Rankers. All from Anantapur.</p>
            <p class="wall__sub">Including all categories<span class="wall__hint"> · Swipe to see every rank →</span><span class="wall__hint wall__hint--wide"> · See every rank</span></p>
          </div>
          <ol class="wall__grid">
            ${ACHIEVERS_2026.map((a, i) => `<li class="wall__t${i === 0 ? ' wall__t--top' : ''}">
              <img src="images/achievers/cut/${a.photo}.png" alt="${esc(a.name)}" width="160" height="160"${i < 5 ? ' fetchpriority="high"' : ' loading="lazy"'} />
              <b class="data">${a.rank}</b><span>${esc(a.name)}</span>
            </li>`).join('')}
          </ol>
          <p class="wall__foot"><span><b class="data">${ACHIEVERS_2026.length}</b> students</span><span><b class="data">${under1000}</b> ranks under 1,000</span><span class="wall__go">See results ${ic('arrow')}</span></p>
        </a>
      </div>
    </section>

    <!-- 2. Results -->
    <section class="section wrap" id="results" data-jump="Results" aria-labelledby="results-h">
      <div class="head">
        <p class="eyebrow">JEE Advanced 2026</p>
        <h2 id="results-h">From AIR ${fmt(Math.min(...ACHIEVERS_2026.map((a) => a.rank)))} to ${fmt(Math.max(...ACHIEVERS_2026.map((a) => a.rank)))}. Every One from Anantapur.</h2>
      </div>
      <div class="bento bento--results">
        ${top4.map((a, i) => `
        <article class="card rank reveal${i === 0 ? ' rank--top' : ''}">
          <img src="images/achievers/${a.photo}.jpg" alt="${esc(a.name)}" width="160" height="160" loading="lazy" />
          <p class="rank__label">All India Rank</p>
          <p class="rank__num data">${fmt(a.rank)}</p>
          <h3>${esc(dotName(a.name))}</h3>
        </article>`).join('')}
        <article class="card stat reveal">
          <div><p class="stat__num data">${ACHIEVERS_2026.length}</p><p>students featured in our JEE Advanced 2026 results</p></div>
          <div><p class="stat__num data">${under1000}</p><p>ranks under 1,000</p></div>
        </article>
      </div>
      <p class="note">Ranks as published on Cognizant’s JEE Advanced 2026 results poster (including all categories). <a href="results.html">See all ${ACHIEVERS_2026.length} achievers ${ic('arrow')}</a></p>
    </section>

    <!-- 3. Why Cognizant -->
    <section class="section wrap" id="why" data-jump="Why Cognizant" aria-labelledby="why-h">
      <div class="head">
        <p class="eyebrow">Why Cognizant</p>
        <h2 id="why-h">Not Just Coaching. A System That Builds Rankers.</h2>
      </div>
      <div class="bento bento--why">
        ${WHY.map(([i, t, d, s]) => `
        <article class="card feat reveal${s ? ' feat--' + s : ''}">
          <span class="tile">${ic(i)}</span>
          <h3>${t}</h3>
          <p>${d}</p>
          ${s === 'tall' ? '<ul class="pills"><li>Daily objective tests</li><li>Fortnightly tests</li><li>Surprise tests</li><li>Individual feedback</li></ul>' : ''}
        </article>`).join('')}
      </div>
    </section>

    <!-- 4. Programmes -->
    <section class="section wrap" id="programmes" data-jump="Programmes" aria-labelledby="prog-h">
      <div class="head">
        <p class="eyebrow">Our Programmes</p>
        <h2 id="prog-h">Finished Class 10 or Class 12? Pick Your Path.</h2>
      </div>
      <div class="path" role="group" aria-label="Which path is yours?">
        <span class="path__q">Which path is yours?</span>
        <button type="button" class="path__btn" data-path="M²" aria-pressed="false">I’ve finished Class 10</button>
        <button type="button" class="path__btn" data-path="PV" aria-pressed="false">I’ve finished Class 12</button>
      </div>
      <div class="bento bento--three">
        ${PROGRAMMES.map((p) => `
        <article class="card prog reveal${p.live ? '' : ' prog--soon'}" data-prog="${p.code}">
          <p class="prog__tag">${p.live ? '' : '<span class="soon">Upcoming</span>'}${p.live ? p.tag : 'Coming soon'}</p>
          <h3><span class="prog__code">${p.code}</span>${p.name}</h3>
          <ul class="ticks">${p.points.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul>
          <a class="more" href="${p.href}">${p.live ? 'Programme details' : 'Read about Eagle Eye'} ${ic('arrow')}</a>
        </article>`).join('')}
      </div>
    </section>

    <!-- 5. Process -->
    <section class="section wrap" id="process" data-jump="Winning Process" aria-labelledby="proc-h">
      <div class="head">
        <p class="eyebrow">Our Winning Process</p>
        <h2 id="proc-h">Three Steps from Concepts to Rank.</h2>
      </div>
      <ol class="steps">
        <li class="card reveal"><span class="steps__n">01</span><h3>Think Sharper</h3><p>Develop analytical thinking, conceptual clarity, and problem-solving skills.</p></li>
        <li class="card reveal"><span class="steps__n">02</span><h3>Ask How and Why</h3><p>Encourage students to ask HOW and WHY through interactive learning and personal faculty guidance.</p></li>
        <li class="card reveal"><span class="steps__n">03</span><h3>Ace the Exam</h3><p>Daily objective tests, assignments, fortnightly tests, surprise tests, and individual feedback.</p></li>
      </ol>
    </section>

    <!-- 6. Gurus -->
    <section class="section wrap" id="gurus" data-jump="Our Gurus" aria-labelledby="gurus-h">
      <div class="head">
        <p class="eyebrow">Meet Our Gurus</p>
        <h2 id="gurus-h">Meet the Mentors Behind the Ranks.</h2>
      </div>
      <div class="bento bento--gurus">
        <article class="card chair reveal">
          <div class="avatar avatar--lg">${chairPhoto}</div>
          <div>
            <p class="eyebrow">Founder Chairman · Mathematics</p>
            <h3>Sri S. V. Ratnakar Prasad</h3>
            <ul class="chair__facts">
              <li><b class="data">25</b><span>years of JEE coaching experience</span></li>
              <li><b class="data">450+</b><span>IITians mentored</span></li>
              <li><b class="data">AIR 7</b><span>produced in IIT-JEE</span></li>
            </ul>
            <p class="chair__exp">Experience at <strong>ALLEN</strong> (Centre Head), <strong>FIITJEE</strong> (Professor) and <strong>Sri Chaitanya</strong> (Sr. IIT Lecturer).</p>
            <a class="more" href="chairman-message.html">Read the Chairman’s message ${ic('arrow')}</a>
          </div>
        </article>
        ${GURUS.map(([s, n, ini, k, d]) => `
        <article class="card guru reveal">
          <div class="avatar" aria-hidden="true">${ini}</div>
          <p class="guru__subject">${s}</p>
          <h3>Sri ${n}</h3>
          <p class="guru__key">${k}</p>
          <p class="guru__d">${d}</p>
        </article>`).join('')}
      </div>
      <p class="note">Faculty photographs will be added when available. <a href="gurus.html">Full faculty profiles ${ic('arrow')}</a></p>
    </section>

    <!-- 7. Campus -->
    <section class="section wrap" id="campus" data-jump="Campus" aria-labelledby="campus-h">
      <div class="head">
        <p class="eyebrow">Campus and Infrastructure</p>
        <h2 id="campus-h">Everything a Serious Student Needs, Under One Roof.</h2>
      </div>
      <div class="bento bento--campus">
        ${CAMPUS.map(([img, t, d, f, w, h]) => `
        <figure class="card shot reveal${f ? ' shot--feature' : ''}">
          <img src="images/${img}" alt="${t} at Cognizant" width="${w}" height="${h}" loading="lazy" />
          <figcaption><h3>${t}</h3><p>${d}</p></figcaption>
        </figure>`).join('')}
        <article class="card feat reveal">
          <span class="tile">${ic('target')}</span>
          <h3>No Phones Needed. Just Focus.</h3>
          <p>Classroom-mode teaching with limited batch sizes. No cell phone is needed for studies.</p>
        </article>
      </div>
    </section>

    <!-- 8. Parents -->
    <section class="section wrap" id="parents" data-jump="For Parents" aria-labelledby="parent-h">
      <div class="parents card reveal">
        <div class="parents__copy">
          <p class="eyebrow">For parents</p>
          <h2 id="parent-h">Never Guess How Your Child Is Doing.</h2>
          <p class="lead">You should never have to guess how your child is doing. At Cognizant, every student is tested daily, every result is reviewed by faculty, and you hear from us at regular parent–teacher meetings. Your child stays close to home, and you stay close to their progress.</p>
          <ul class="ticks ticks--grid">
            <li>${ic('check')}Daily academic monitoring</li>
            <li>${ic('check')}Individual feedback</li>
            <li>${ic('check')}Personal counselling</li>
            <li>${ic('check')}Motivation sessions by experts</li>
            <li>${ic('check')}Regular parent–teacher meetings</li>
            <li>${ic('check')}Psychological counselling</li>
          </ul>
        </div>
        <ol class="rhythm" aria-label="How often progress is checked">
          <li><b>Daily</b><span>Objective tests and assignments</span></li>
          <li><b>Every fortnight</b><span>Fortnightly tests, plus surprise tests</span></li>
          <li><b>After every test</b><span>Faculty feedback on strengths and weak areas</span></li>
          <li><b>At regular intervals</b><span>Parent–teacher meetings</span></li>
        </ol>
      </div>
    </section>

    <!-- 9. Admission process -->
    <section class="section wrap" id="admissions" data-jump="Admission Process" aria-labelledby="adm-h">
      <div class="head">
        <p class="eyebrow">Admission Process</p>
        <h2 id="adm-h">Join Cognizant in Four Simple Steps.</h2>
      </div>
      <ol class="timeline">
        <li class="reveal"><span class="timeline__dot">1</span><h3>Send an Enquiry</h3><p>Submit an admission enquiry, or call 80966 51111.</p></li>
        <li class="reveal"><span class="timeline__dot">2</span><h3>Pick Your Programme</h3><p>Select M² after Class 10 or PV after Class 12.</p></li>
        <li class="reveal"><span class="timeline__dot">3</span><h3>Take the Assessment</h3><p>Complete CAT for M², or the previous-result assessment for PV.</p></li>
        <li class="reveal"><span class="timeline__dot">4</span><h3>Start Classes</h3><p>Complete admission and begin the academic journey.</p></li>
      </ol>
      <button type="button" class="cat card reveal" aria-expanded="false" aria-controls="catBack">
        <span class="cat__front"><span class="tile">${ic('target')}</span><span><b>The CAT in 30 seconds</b><small>Cognizant Admission Test for M². <span class="cat__tap">Tap to see the pattern</span></small></span></span>
        <span class="cat__back" id="catBack">
          <span class="cat__row"><b class="data">75</b> minutes</span><span class="cat__row"><b class="data">50</b> objective questions</span>
          <span class="cat__row cat__row--wide"><b>JEE (MPC)</b> Chemistry 15 · Physics 15 · Mathematics 20</span>
          <span class="cat__row cat__row--wide"><b>NEET (BPC)</b> Chemistry 15 · Physics 15 · Biology 15 · Simple Mathematics 5</span>
          <span class="cat__row cat__row--wide"><b>Marking</b> +4 correct · −1 incorrect · 0 not attempted</span>
        </span>
      </button>
      <div class="center"><a class="btn btn--cta btn--lg" href="#enquire">Start Your Admission Journey ${ic('arrow')}</a></div>
    </section>

    <!-- 10. Fees -->
    <section class="section wrap" id="fees" data-jump="Pricing and Admissions" aria-labelledby="fee-h">
      <div class="head">
        <p class="eyebrow">Pricing and Admissions</p>
        <h2 id="fee-h">Talk to Us About Fees, One to One.</h2>
        <p class="sub">Fees depend on the programme and stream. Our admissions team will share the current fee details on a call.</p>
      </div>
      <div class="bento bento--three">
        <article class="card price reveal"><h3><span class="prog__code">M²</span>Two-Year Integrated Programme</h3><p>After Class 10 · MPC or BPC · with Cognizant Junior College</p><p class="price__fee">Contact Admissions for Fee Details</p><a class="btn btn--cta" href="#enquire">Enquire</a></article>
        <article class="card price reveal"><h3><span class="prog__code">PV</span>One-Year Long-Term Programme</h3><p>After Class 12 · dedicated JEE or NEET preparation</p><p class="price__fee">Contact Admissions for Fee Details</p><a class="btn btn--cta" href="#enquire">Enquire</a></article>
        <article class="card price price--soon reveal"><h3><span class="prog__code">E²</span>Upcoming Programme</h3><p>Eagle Eye teaching methodology · not open for admission yet</p><p class="price__fee">Details will be announced</p><a class="btn btn--ghost" href="${TEL1}">Call for updates</a></article>
      </div>
    </section>

    <!-- 11. FAQ -->
    <section class="section wrap wrap--narrow" id="faq" data-jump="FAQ" aria-labelledby="faq-h">
      <div class="head">
        <p class="eyebrow">FAQ</p>
        <h2 id="faq-h">Got Questions? Tap One.</h2>
      </div>
      <div class="faq">
        ${FAQ.map(([q, a]) => `<details class="card"><summary>${q}<span class="faq__tap">Tap to open</span>${ic('plus')}</summary><p>${a}</p></details>`).join('')}
      </div>
    </section>

    <!-- 12. Final conversion -->
    <section class="section wrap" id="enquire" data-jump="Enquire" aria-labelledby="final-h">
      <div class="final card">
        <div class="final__copy">
          <h2 id="final-h">Your Rank Story Starts Here.</h2>
          <p class="lead">Give your child the academic environment, mentorship, and preparation needed to achieve their IIT-JEE and NEET dreams.</p>
          <ul class="contact">
            <li>${ic('phone')}<span><a href="${TEL1}">80966 51111</a> · <a href="${TEL2}">80966 71111</a></span></li>
            <li>${ic('pin')}<span><a href="${MAP}" target="_blank" rel="noopener">Ramnagar 80 Feet Road, Near Ayyappaswamy Temple, Anantapur, Andhra Pradesh</a></span></li>
          </ul>
        </div>
        <form class="form" id="lpForm" novalidate>
          <h3>Enquire for Admission</h3>
          <label>Student name *<input name="student_name" autocomplete="name" autocapitalize="words" required minlength="2" maxlength="50" /></label>
          <label>Mobile number *<span class="tel"><b>+91</b><input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" required pattern="[6-9][0-9]{9}" maxlength="10" placeholder="10-digit mobile number" /></span></label>
          <div class="form__row">
            <label>Programme<select name="program_slug"><option value="">Not sure yet</option><option value="meta-morph">M² (Meta Morph)</option><option value="pyrric-victors">PV (Pyrric Victors)</option></select></label>
            <label>Current class<select name="class_year"><option value="">Select</option><option>10th</option><option>Inter 1st year</option><option>Inter 2nd year</option><option>12th passed</option><option>Other</option></select></label>
          </div>
          <label>Parent / guardian name<input name="parent_name" autocapitalize="words" maxlength="100" /></label>
          <label class="hp" aria-hidden="true">Leave empty<input name="website" tabindex="-1" autocomplete="off" /></label>
          <button class="btn btn--cta btn--lg btn--block" type="submit">Enquire for Admission ${ic('arrow')}</button>
          <p class="form__status" id="lpStatus" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  </main>

  ${shell.footer()}

  ${shell.dock('#enquire')}

  <script src="config.js"></script>
  <script src="shell.js" defer></script>
  <script src="landing.js" defer></script>
  <script src="climb.js" defer></script>
</body>
</html>
`;
}

module.exports = { html };
