// Homepage: a premium, story-led page built only from real content (see content.js).
const { icon, PHONE1, PHONE2, MAPS, RESULTS_SM } = require('./layout');
const C = require('./content');

const fmt = (n) => n.toLocaleString('en-IN');
const portrait = (a, cls = '') => `<img class="${cls}" src="images/achievers/${a.photo}.jpg" alt="${a.name}" width="160" height="160" loading="lazy" />`;
const [top, ...rest] = C.ACHIEVERS_2026;

/** Horizontal, swipeable strip of achiever cards. Shared with results.html. */
const rankCards = (list, extra = '') => list.map((a) => `
            <li class="rank-card${extra}">
              ${portrait(a, 'rank-card__photo')}
              <span class="rank-card__label">JEE Advanced 2026</span>
              <strong class="rank-card__rank"><small>Rank</small>${fmt(a.rank)}</strong>
              <span class="rank-card__name">${a.name}</span>
            </li>`).join('');

const statsStrip = () => `
    <section class="stats" aria-label="Key figures">
      <div class="container">
        <ul class="stats__grid">
          ${C.STATS.map((s) => `<li class="stats__item reveal">
            <strong><span>${s.prefix || ''}</span>${s.prefix
              ? `<span>${fmt(s.value)}</span>` /* a rank never animates: counting up would flash better ranks than the real one */
              : `<span class="count" data-count="${s.value}">${fmt(s.value)}</span>`}<span>${s.suffix || ''}</span></strong>
            <span>${s.label}</span>
          </li>`).join('\n          ')}
        </ul>
        <p class="stats__note">Ranks as published on our JEE Advanced 2026 results poster, including all categories.</p>
      </div>
    </section>`;

const faqList = (items, placeholders = []) => `
        <div class="faq">
          ${items.map(([q, a]) => `<details class="faq__item reveal">
            <summary>${q}<span class="faq__icon" aria-hidden="true">${icon('plus')}</span></summary>
            <p>${a}</p>
          </details>`).join('\n          ')}
          ${placeholders.map((p) => C.ph(`FAQ: ${p}`)).join('')}
        </div>`;

const journey = () => `
        <ol class="journey">
          ${C.ADMISSION_STEPS.map((s, i) => `<li class="journey__step reveal">
            <span class="journey__num">${String(i + 1).padStart(2, '0')}</span>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </li>`).join('\n          ')}
        </ol>`;

const body = `
    <section class="lux-hero">
      <div class="lux-hero__bg" aria-hidden="true"><div class="lux-hero__grid"></div><div class="hero__glow"></div></div>
      <div class="container lux-hero__inner">
        <div class="lux-hero__copy">
          <span class="eyebrow eyebrow--light">Institute for NEET &amp; JEE · Anantapur</span>
          <h1 class="display">The IIT revolution <em>begins here.</em></h1>
          <p class="lux-hero__tag">No Vijayawada. No Hyderabad. Just Anantapur excellence.</p>
          <p class="lead">Founded in 2022 by Mr. S V Ratnakar Prasad, an acclaimed IIT Mathematics Professor, with one goal: to produce more NEET and JEE rankers from Cognizant.</p>
          <div class="hero__ctas">
            <a href="contact.html#enquire" class="btn btn--primary btn--lg">Enquire for admission ${icon('arrow')}</a>
            <a href="${MAPS}" target="_blank" rel="noopener" class="btn btn--glass btn--lg">${icon('pin')}Plan a campus visit</a>
          </div>
        </div>

        <a class="spot" href="results.html" aria-label="JEE Advanced 2026 results: see all achievers">
          <div class="spot__main">
            ${portrait(top, 'spot__photo').replace('loading="lazy"', 'loading="eager" fetchpriority="high"')}
            <div>
              <span class="spot__label">JEE Advanced 2026</span>
              <strong class="spot__rank"><small>Rank</small>${fmt(top.rank)}</strong>
              <span class="spot__name">${top.name}</span>
            </div>
          </div>
          <ul class="spot__row">
            ${rest.slice(0, 4).map((a) => `<li>${portrait(a)}<span>${fmt(a.rank)}</span></li>`).join('')}
          </ul>
          <span class="spot__more">All from Anantapur · see all ${C.ACHIEVERS_2026.length} achievers ${icon('arrow')}</span>
        </a>
      </div>
    </section>
${statsStrip()}

    <section class="section" id="why">
      <div class="container">
        <div class="section__head section__head--split reveal">
          <div>
            <span class="eyebrow">Why Cognizant</span>
            <h2 class="display-2">Five reasons parents trust us with their child’s future</h2>
          </div>
          <p>Quality teaching, a proven winning process and a system that watches over every student, all under one roof in Anantapur.</p>
        </div>
        <div class="bento">
          ${C.STRENGTHS.slice(0, C.HOME_REASONS).map((s, i) => `<article class="bento__item${s.big ? ' bento__item--big' : ''} reveal">
            <span class="bento__num">${String(i + 1).padStart(2, '0')}</span>
            <div class="bento__icon">${icon(s.icon)}</div>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </article>`).join('\n          ')}
          ${C.ph('Hostel and campus facilities')}
        </div>
        <div class="center-link reveal"><a href="why-cognizant.html" class="link-arrow">Explore the Cognizant way ${icon('arrow')}</a></div>
      </div>
    </section>

    <section class="section section--soft" id="programs">
      <div class="container">
        <div class="section__head reveal">
          <span class="eyebrow">Programmes</span>
          <h2 class="display-2">A path for every stage of the journey</h2>
          <p>Focused JEE and NEET preparation, from the first day of Intermediate to the year after Class 12.</p>
        </div>
        <div class="paths">
          <a class="path reveal" href="meta-morph.html">
            <span class="path__stage">After Class 10</span>
            <h3><span class="path__code">M²</span> Meta Morph</h3>
            <p>A two-year programme integrated with Cognizant Junior College. Choose MPC or BPC, with focused coaching for JEE and NEET.</p>
            <ul class="tags"><li>2 years</li><li>MPC / BPC</li><li>Admission via CAT</li></ul>
            <span class="link-arrow">View programme ${icon('arrow')}</span>
          </a>
          <a class="path path--dark reveal" href="pyrric-victors.html">
            <span class="path__stage">After Class 12</span>
            <h3><span class="path__code">PV</span> Pyrric Victors</h3>
            <p>One-year long-term coaching for NEET / JEE, for students who have passed second year Intermediate.</p>
            <ul class="tags"><li>1 year</li><li>NEET / JEE</li><li>Assessment-based admission</li></ul>
            <span class="link-arrow">View programme ${icon('arrow')}</span>
          </a>
          <a class="path path--muted reveal" href="eagle-eye.html">
            <span class="path__stage">Coming soon</span>
            <h3><span class="path__code">E²</span> Eagle Eye</h3>
            <p>The effective teaching methodology to be introduced soon.</p>
            <span class="link-arrow">Learn more ${icon('arrow')}</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section" id="method">
      <div class="container method">
        <div class="method__intro reveal">
          <span class="eyebrow">Our teaching methodology</span>
          <h2 class="display-2">How we turn effort into ranks</h2>
          <p>Our winning process builds the thinking behind the answer, then tests it every day until exam day feels familiar.</p>
          <a href="winning-process.html" class="btn btn--dark">The winning process ${icon('arrow')}</a>
        </div>
        <ol class="method__steps">
          <li class="reveal"><span>01</span><div><h3>Improve IQ</h3><p>An analytical, structured and conceptual approach: read the problem, understand it, then solve it with the best technique in the shortest time.</p></div></li>
          <li class="reveal"><span>02</span><div><h3>Build confidence</h3><p>Students are encouraged to ask HOW and WHY, and to bring every question to their faculty.</p></div></li>
          <li class="reveal"><span>03</span><div><h3>Master the exam</h3><p>Daily objective tests, fortnightly tests, assignments and surprise tests, each followed by individual feedback.</p></div></li>
        </ol>
      </div>
      <div class="container">
        <div class="monitor reveal">
          <h3>How parents can see progress</h3>
          <ul class="monitor__grid">
            ${C.MONITORING.map(([i, t, d]) => `<li>${icon(i)}<div><strong>${t}</strong><span>${d}</span></div></li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    <section class="section section--dark results-x" id="results">
      <div class="container">
        <div class="section__head section__head--split section__head--light reveal">
          <div>
            <span class="eyebrow eyebrow--light">Results · JEE Advanced 2026</span>
            <h2 class="display-2">Anantapur’s record-breaking performance</h2>
          </div>
          <div class="results-x__actions">
            <button class="btn btn--glass" id="openPoster">View the results poster</button>
            <a href="results.html" class="btn btn--primary">All results ${icon('arrow')}</a>
          </div>
        </div>
      </div>
      <div class="scroller" data-scroller>
        <ul class="scroller__track" tabindex="0" aria-label="JEE Advanced 2026 achievers">${rankCards(C.ACHIEVERS_2026)}
        </ul>
        <div class="container scroller__nav">
          <button class="scroller__btn" data-dir="-1" aria-label="Previous achievers">${icon('chev-l')}</button>
          <button class="scroller__btn" data-dir="1" aria-label="Next achievers">${icon('chev-r')}</button>
        </div>
      </div>
      <div class="container"><p class="results-x__note">Heartfelt congratulations to these students, their parents and our faculty members. Ranks as published on our results poster, including all categories.</p></div>
    </section>

    <section class="section" id="faculty">
      <div class="container faculty-x">
        <div class="faculty-x__lead reveal">
          <div class="faculty-x__mono" aria-hidden="true">SV</div>
          <span class="eyebrow">Faculty excellence</span>
          <h2 class="display-2">Led by a mentor with 25 years of producing rankers</h2>
          <p>Our Founder Chairman, Sri S V Ratnakar Prasad, has 25 years of JEE coaching experience: EAMCET first rank three times, AIEEE single-digit ranks three times, AIR 7 in IIT-JEE and more than 450 IITians. He has served as Centre Head at ALLEN, Professor at FIITJEE and Sr. IIT Lecturer at Sri Chaitanya.</p>
          <a href="gurus.html" class="btn btn--primary">Meet all our Gurus ${icon('arrow')}</a>
        </div>
        <ul class="faculty-x__subjects">
          <li class="reveal"><strong>Mathematics</strong><span>IIT Indore alumnus · JEE Advanced 2013 topper</span></li>
          <li class="reveal"><strong>Physics</strong><span>IIT-ISM Dhanbad alumnus · JEE Advanced 2012 topper</span></li>
          <li class="reveal"><strong>Chemistry</strong><span>NIT Rourkela B.Tech &amp; M.Tech · 5 years in JEE coaching</span></li>
          <li class="reveal"><strong>Biology</strong><span>15 years at FIITJEE and ALLEN · 250+ medicos</span></li>
        </ul>
      </div>
    </section>

    <section class="section section--soft" id="campus">
      <div class="container">
        <div class="section__head section__head--split reveal">
          <div>
            <span class="eyebrow">Campus and infrastructure</span>
            <h2 class="display-2">Built for focus</h2>
          </div>
          <p>Air-conditioned classrooms, a computer-based test lab and science labs, designed to keep students stress-free and attentive.</p>
        </div>
        <div class="mosaic">
          ${C.CAMPUS.slice(0, 5).map((c) => `<figure class="mosaic__item${c.feature ? ' mosaic__item--feature' : ''} reveal">
            <img src="images/${c.img}" alt="${c.title}" loading="lazy" />
            <figcaption>${c.title}</figcaption>
          </figure>`).join('\n          ')}
          ${C.ph('Hostel, dining and sports photos')}
        </div>
        <div class="center-link reveal"><a href="campus-life.html" class="link-arrow">Explore campus life ${icon('arrow')}</a></div>
      </div>
    </section>

    ${C.SHOW_PLACEHOLDERS ? `<section class="section" id="voices">
      <div class="container">
        <div class="section__head reveal"><span class="eyebrow">Voices</span><h2 class="display-2">Student life and testimonials</h2></div>
        <div class="ph-grid">${C.ph('Student life and activities photos')}${C.ph('Parent testimonials (with consent)')}${C.ph('Student success stories and videos')}</div>
      </div>
    </section>` : ''}

    <section class="section" id="message">
      <div class="container">
        <figure class="message reveal">
          ${icon('quote', 'message__mark')}
          <blockquote>This coaching is not just about preparation for any examination, but it’s about preparation for life itself.</blockquote>
          <p>We understand that as a parent, you certainly want the best for your child. We are committed to nurture and shape up the talent and intelligence of our students in the right direction.</p>
          <figcaption>
            <span class="avatar" aria-hidden="true">SV</span>
            <span><strong>S V Ratnakar Prasad</strong>Founder Chairman</span>
            <a href="chairman-message.html" class="link-arrow">Read the full message ${icon('arrow')}</a>
          </figcaption>
        </figure>
        ${C.ph('Principal’s message and photo')}
      </div>
    </section>

    <section class="section section--soft" id="admissions">
      <div class="container">
        <div class="section__head section__head--split reveal">
          <div>
            <span class="eyebrow">Admission process</span>
            <h2 class="display-2">Four steps to joining Cognizant</h2>
          </div>
          <a href="admissions.html" class="btn btn--dark">Admission details ${icon('arrow')}</a>
        </div>
        ${journey()}
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container faq-wrap">
        <div class="section__head reveal">
          <span class="eyebrow">Questions parents ask</span>
          <h2 class="display-2">Frequently asked questions</h2>
          <p>Something else on your mind? Call <a href="tel:${PHONE1}">80966 51111</a> or <a href="tel:${PHONE2}">80966 71111</a>.</p>
        </div>
        ${faqList(C.FAQ.slice(0, 6), C.FAQ_PLACEHOLDERS)}
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="finale reveal">
          <div>
            <span class="eyebrow eyebrow--light">Begin the journey</span>
            <h2 class="display-2">Your rank story can begin in Anantapur.</h2>
            <p>Send an enquiry and our team will call you back about programmes, the Cognizant Admission Test and fees.</p>
          </div>
          <div class="finale__actions">
            <a href="contact.html#enquire" class="btn btn--primary btn--lg">Enquire for admission ${icon('arrow')}</a>
            <a href="tel:${PHONE1}" class="btn btn--glass btn--lg">${icon('phone')}Call 80966 51111</a>
          </div>
        </div>
      </div>
    </section>`;

module.exports = {
  page: {
    file: 'index.html', active: 'home', modal: true, title: 'Home',
    description: 'Cognizant – Institute for NEET and JEE, Anantapur. JEE Advanced 2026 rank 201 and more, all from Anantapur. Founded by IIT Mathematics Professor S V Ratnakar Prasad.',
    body,
  },
  rankCards, statsStrip, faqList, journey, portrait, fmt,
};
