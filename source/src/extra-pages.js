// New pages: Results, Campus Life, Admissions. Real content only (see content.js).
const { pageHero, ctaBand, icon, PHONE1, RESULTS_SM } = require('./layout');
const C = require('./content');
const { rankCards, statsStrip, faqList, journey } = require('./home');

const pages = [];

/* ================================================================== RESULTS */
pages.push({
  file: 'results.html', active: 'results', title: 'Results and Achievers', modal: true,
  description: 'Cognizant JEE Advanced 2026 results: 10 achievers from Anantapur, best rank 201.',
  body: `
    ${pageHero({ eyebrow: 'Results', title: 'Results and achievers', lead: 'No Vijayawada. No Hyderabad. Just Anantapur excellence.' })}
${statsStrip()}

    <section class="section">
      <div class="container">
        ${C.SHOW_PLACEHOLDERS ? `<div class="filters" role="tablist" aria-label="Filter by exam">
          <button class="filter is-active" role="tab" aria-selected="true">JEE Advanced 2026</button>
          <button class="filter" role="tab" aria-selected="false" disabled>JEE Main</button>
          <button class="filter" role="tab" aria-selected="false" disabled>NEET</button>
          <button class="filter" role="tab" aria-selected="false" disabled>Board exams</button>
        </div>` : ''}
        <div class="section__head section__head--split reveal">
          <div>
            <span class="eyebrow">JEE Advanced 2026</span>
            <h2 class="display-2">The IIT revolution begins here</h2>
          </div>
          <p>Heartfelt congratulations and best wishes to the students who achieved these outstanding results, to their parents, and to our faculty members.</p>
        </div>
        <ul class="rank-grid">${rankCards(C.ACHIEVERS_2026, ' reveal')}
        </ul>
        <p class="results-x__note results-x__note--dark">All from Anantapur. Ranks as published on our results poster, including all categories.</p>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container poster-feature">
        <div class="reveal">
          <span class="eyebrow">The official poster</span>
          <h2 class="display-2">See the full JEE Advanced 2026 results</h2>
          <p>Open the poster exactly as published by Cognizant.</p>
          <button class="btn btn--primary" id="openPoster">View the poster ${icon('arrow')}</button>
        </div>
        <img class="poster-feature__img reveal" src="${RESULTS_SM}" alt="Cognizant JEE Advanced 2026 results poster" loading="lazy" />
      </div>
    </section>

    ${C.SHOW_PLACEHOLDERS ? `<section class="section">
      <div class="container"><div class="ph-grid">
        ${C.ph('JEE Main results, by year')}${C.ph('NEET results, by year')}${C.ph('Board (IPE) results')}${C.ph('Student success stories and testimonial videos')}
      </div></div>
    </section>` : ''}
    ${ctaBand('Could your child be on next year’s poster?', 'Talk to our team about the right programme and the Cognizant Admission Test.')}`,
});

/* ================================================================== CAMPUS LIFE */
const cats = [...new Set(C.CAMPUS.map((c) => c.cat))];
pages.push({
  file: 'campus-life.html', active: 'campus', title: 'Campus Life',
  description: 'Campus life at Cognizant, Anantapur: hi-tech AC classrooms, computer-based test lab, science labs, tests, counselling and parent-teacher meetings.',
  body: `
    ${pageHero({ eyebrow: 'Why Cognizant', title: 'Campus life', lead: 'A learning environment designed to keep students stress-free and attentive.', crumbs: [['Why Cognizant', 'why-cognizant.html']] })}

    <section class="section">
      <div class="container">
        <div class="filters reveal" role="tablist" aria-label="Filter campus photos">
          <button class="filter cfilter is-active" role="tab" aria-selected="true" data-cat="all">All</button>
          ${cats.map((c) => `<button class="filter cfilter" role="tab" aria-selected="false" data-cat="${c}">${c}</button>`).join('\n          ')}
        </div>
        <div class="mosaic mosaic--page" id="campusGrid">
          ${C.CAMPUS.map((c) => `<figure class="mosaic__item${c.feature ? ' mosaic__item--feature' : ''} reveal" data-cat="${c.cat}">
            <img src="images/${c.img}" alt="${c.title}" loading="lazy" />
            <figcaption><span>${c.cat}</span>${c.title}</figcaption>
          </figure>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container split split--top">
        <div class="reveal">
          <span class="eyebrow">Enabling infrastructure</span>
          <h2 class="display-2">The environment matters as much as the lesson</h2>
          <p>We firmly believe that a student's learning environment is equally important for efficient and effective output. We aim to provide the best environment with neat and clean air-conditioned classrooms to keep students stress-free and attentive.</p>
        </div>
        <ul class="monitor__grid monitor__grid--stack reveal">
          ${C.MONITORING.map(([i, t, d]) => `<li>${icon(i)}<div><strong>${t}</strong><span>${d}</span></div></li>`).join('')}
        </ul>
      </div>
    </section>

    ${C.SHOW_PLACEHOLDERS ? `<section class="section">
      <div class="container"><div class="ph-grid">${C.CAMPUS_PLACEHOLDERS.map((p) => C.ph(p)).join('')}</div></div>
    </section>` : ''}
    ${ctaBand('See the campus for yourself', 'Visit us at Ramnagar 80 Feet Road, Anantapur, or give us a call.')}`,
});

/* ================================================================== ADMISSIONS */
pages.push({
  file: 'admissions.html', active: 'admissions', title: 'Admissions',
  description: 'Admissions at Cognizant: choose M² after Class 10 or PV after Class 12, the Cognizant Admission Test (CAT) pattern, and frequently asked questions.',
  body: `
    ${pageHero({ eyebrow: 'Admissions', title: 'Admissions', lead: 'From your first enquiry to your first class: here is how joining Cognizant works.' })}

    <section class="section">
      <div class="container">
        <div class="section__head reveal"><span class="eyebrow">The journey</span><h2 class="display-2">Four steps to joining Cognizant</h2></div>
        ${journey()}
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <div class="section__head reveal"><span class="eyebrow">Find your programme</span><h2 class="display-2">Which stage is your child at?</h2></div>
        <div class="chooser">
          <a class="chooser__card reveal" href="meta-morph.html">
            <span class="chooser__q">Finishing Class 10?</span>
            <h3>M² (Meta Morph)</h3>
            <p>Two years integrated with Cognizant Junior College. MPC or BPC, with focused JEE / NEET coaching. Admission through the Cognizant Admission Test.</p>
            <span class="link-arrow">View M² ${icon('arrow')}</span>
          </a>
          <a class="chooser__card reveal" href="pyrric-victors.html">
            <span class="chooser__q">Passed Class 12?</span>
            <h3>PV (Pyrric Victors)</h3>
            <p>One-year long-term coaching for NEET / JEE. Direct admission after assessment of the previous result.</p>
            <span class="link-arrow">View PV ${icon('arrow')}</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container cat-x">
        <div class="reveal">
          <span class="eyebrow">For M² admission</span>
          <h2 class="display-2">The Cognizant Admission Test</h2>
          <p>A 75-minute objective test with 50 questions. No admission to M² is taken without CAT.</p>
          <a href="meta-morph.html" class="link-arrow">Full test pattern ${icon('arrow')}</a>
        </div>
        <dl class="cat-x__facts reveal">
          <div><dt>75</dt><dd>minutes</dd></div>
          <div><dt>50</dt><dd>questions</dd></div>
          <div><dt>+4</dt><dd>correct answer</dd></div>
          <div><dt>−1</dt><dd>incorrect answer</dd></div>
        </dl>
      </div>
      ${C.ph('Admission calendar, fee structure and scholarships')}
    </section>

    <section class="section section--soft">
      <div class="container faq-wrap">
        <div class="section__head reveal"><span class="eyebrow">Questions parents ask</span><h2 class="display-2">Frequently asked questions</h2></div>
        ${faqList(C.FAQ, C.FAQ_PLACEHOLDERS)}
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="finale reveal">
          <div>
            <span class="eyebrow eyebrow--light">Ready when you are</span>
            <h2 class="display-2">Start with a simple enquiry.</h2>
            <p>Our team will call you back about programmes, the Cognizant Admission Test and fees.</p>
          </div>
          <div class="finale__actions">
            <a href="contact.html#enquire" class="btn btn--primary btn--lg">Enquire for admission ${icon('arrow')}</a>
            <a href="tel:${PHONE1}" class="btn btn--glass btn--lg">${icon('phone')}Call 80966 51111</a>
          </div>
        </div>
      </div>
    </section>`,
});

module.exports = pages;
