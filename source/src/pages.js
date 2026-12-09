// Page content. All copy is taken from the live cognizantap.in pages; only the presentation is new.
const { pageHero, ctaBand, icon, PHONE1, PHONE2, MAPS, RESULTS_SM } = require('./layout');
const UP = 'images/';

/* ------------------------------------------------------------------ helpers */
const checklist = (items) => `<ul class="checklist">${items.map((t) => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>`;
const lettered = (items) => `<ol class="lettered">${items.map((t, i) => `<li><span class="lettered__key">${String.fromCharCode(65 + i)}</span><span>${t}</span></li>`).join('')}</ol>`;
const relatedCards = (items) => `<div class="related">${items.map(([ico, t, d, h]) => `
          <a class="card related__card reveal" href="${h}">
            <div class="icon-tile icon-tile--sm">${icon(ico)}</div>
            <div><h3>${t}</h3><p>${d}</p></div>
            ${icon('arrow', 'related__arrow')}
          </a>`).join('')}
        </div>`;
const notice = (text, tone = 'amber') => `<div class="notice notice--${tone} reveal">${icon('info')}<p>${text}</p></div>`;

const pages = [];

/* ================================================================== HOME */
pages.push({
  file: 'index.html', active: 'home', modal: true, title: 'Home',
  description: 'Cognizant – Institute for NEET and JEE in Anantapur. Founded by Mr. S V Ratnakar Prasad, an acclaimed IIT Mathematics Professor.',
  body: `
    <section class="hero">
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="container hero__grid">
        <div class="hero__copy">
          <span class="eyebrow eyebrow--light">Institute for NEET &amp; JEE · Anantapur</span>
          <h1>Introducing in Anantapur <span class="accent">the one of its kind</span></h1>
          <p class="lead">Founded by Mr. S V Ratnakar Prasad, an acclaimed IIT Mathematics Professor, with one goal: to produce more NEET and JEE rankers.</p>
          <div class="hero__ctas">
            <a href="#programs" class="btn btn--primary btn--lg">Explore programs ${icon('arrow')}</a>
            <a href="about.html" class="btn btn--glass btn--lg">About us</a>
          </div>
          <ul class="hero__facts">
            <li><strong>25+</strong><span>Years of experience</span></li>
            <li><strong>3</strong><span>Focused programs</span></li>
            <li><strong>IIT</strong><span>Professor-founded</span></li>
          </ul>
        </div>
        <a class="hero__card" href="#results" aria-label="See JEE Advanced 2026 results">
          <span class="badge badge--amber">New · Results 2026</span>
          <img src="${RESULTS_SM}" alt="Cognizant JEE Advanced 2026 results" loading="eager" />
        </a>
      </div>
    </section>

    <section class="section" id="programs">
      <div class="container">
        <div class="section__head reveal">
          <span class="eyebrow">Programs</span>
          <h2>Courses built for every stage</h2>
          <p>Choose the program that fits your goal and your year of study.</p>
        </div>
        <div class="programs">
          <article class="card program reveal">
            <div class="icon-tile">${icon('flask', 'ico--lg')}</div>
            <h3>M<sup>2</sup> <small>Meta Morph</small></h3>
            <p>Cognizant provides best in class training for NEET aspirants.</p>
            <a href="meta-morph.html" class="link-arrow">Click for more info ${icon('arrow')}</a>
          </article>
          <article class="card program reveal">
            <span class="badge badge--soft program__badge">Coming soon</span>
            <div class="icon-tile">${icon('eye', 'ico--lg')}</div>
            <h3>E<sup>2</sup> <small>Eagle Eye</small></h3>
            <p>The effective teaching methodology to be introduced soon.</p>
            <a href="eagle-eye.html" class="link-arrow">Click for more info ${icon('arrow')}</a>
          </article>
          <article class="card program reveal">
            <div class="icon-tile">${icon('vector', 'ico--lg')}</div>
            <h3>PV <small>Pyrric Vectors</small></h3>
            <p>Specially designed course for Intermediate 2nd Year students.</p>
            <a href="pyrric-victors.html" class="link-arrow">Click for more info ${icon('arrow')}</a>
          </article>
          <article class="card goal reveal">
            <h3>Our main goal is to produce more NEET and JEE rankers from Cognizant</h3>
            <a href="contact.html" class="btn btn--dark">Join us ${icon('arrow')}</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--soft" id="about">
      <div class="container about">
        <div class="about__media reveal">
          <img src="${UP}about-us.jpg" alt="Students at Cognizant" loading="lazy" />
          <div class="about__stat"><strong>25+</strong><span>Years of experience</span></div>
        </div>
        <div class="about__copy reveal">
          <span class="eyebrow">About us</span>
          <h2>Cognizant was founded in 2022 by Mr. S V Ratnakar Prasad, an acclaimed IIT Mathematics Professor</h2>
          <p>Quality teaching, unique teaching methodologies and a proven winning process, all under one roof in Anantapur.</p>
          <a href="about.html" class="btn btn--primary">Explore more ${icon('arrow')}</a>
        </div>
      </div>
    </section>

    <section class="section" id="why">
      <div class="container">
        <div class="section__head reveal">
          <span class="eyebrow">Why Cognizant</span>
          <h2>What sets us apart</h2>
          <p>Come visit us and explore our quality teaching, unique teaching methodologies, our winning process, and get acquainted with our system.</p>
        </div>
        <div class="features">
          <a class="card feature reveal" href="the-quality.html">
            <div class="feature__img"><img src="${UP}quality.jpg" alt="" loading="lazy" /></div>
            <div class="feature__body">
              <div class="icon-tile icon-tile--sm">${icon('award')}</div>
              <h3>The Quality</h3>
              <p>We provide quality education to our students by our expert faculties reputed around the nation.</p>
            </div>
          </a>
          <a class="card feature reveal" href="winning-process.html">
            <div class="feature__img feature__img--art" aria-hidden="true">${icon('trophy')}</div>
            <div class="feature__body">
              <div class="icon-tile icon-tile--sm">${icon('trophy')}</div>
              <h3>Winning Process</h3>
              <p>We depend on win-win collaboration to make our students win in the competitive examinations.</p>
            </div>
          </a>
          <a class="card feature reveal" href="cognizant-system.html">
            <div class="feature__img"><img src="${UP}hitech-classroom.jpg" alt="" loading="lazy" /></div>
            <div class="feature__body">
              <div class="icon-tile icon-tile--sm">${icon('layers')}</div>
              <h3>Cognizant System</h3>
              <p>Our unique system with wide variety of teaching methodologies help you achieve your goals for sure.</p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="section section--dark" id="results">
      <div class="container results">
        <div class="results__copy reveal">
          <span class="eyebrow eyebrow--light">Results</span>
          <h2>JEE Advanced 2026: Anantapur's record-breaking performance</h2>
          <p>Heartfelt congratulations and best wishes to the students who achieved these outstanding results, to their parents, and to our faculty members.</p>
          <a href="tel:${PHONE1}" class="btn btn--primary">Talk to us ${icon('arrow')}</a>
        </div>
        <button class="results__poster reveal" id="openPoster" aria-label="View results poster full size">
          <img src="${RESULTS_SM}" alt="Cognizant JEE Advanced 2026 results poster" loading="lazy" />
          <span class="results__zoom">Tap to view full size</span>
        </button>
      </div>
    </section>

    <section class="section" id="events">
      <div class="container">
        <div class="section__head reveal">
          <span class="eyebrow">Recent events</span>
          <h2>Check our upcoming events</h2>
        </div>
        <article class="card event reveal">
          <div class="event__img"><img src="images/event-launch.jpg" alt="" loading="lazy" /></div>
          <div class="event__body">
            <h3>Official Launch of Cognizant</h3>
            <ul class="meta">
              <li>${icon('cal')}26 January, 2023</li>
              <li>${icon('pin')}Ramnagar 80 Feet Road, Anantapur</li>
              <li>${icon('clock')}06.00 P.M. – End</li>
            </ul>
            <a href="updates.html" class="link-arrow">All updates ${icon('arrow')}</a>
          </div>
        </article>
      </div>
    </section>

    <section class="section section--soft" id="contact">
      <div class="container contact">
        <div class="contact__copy reveal">
          <span class="eyebrow">Reach us</span>
          <h2>Visit the campus or give us a call</h2>
          <ul class="contact__list">
            <li><div class="icon-tile icon-tile--sm">${icon('pin')}</div>
              <div><strong>Address</strong><span>Ramnagar 80 Feet Road, Opp. to Ayyappa Swamy Temple, Anantapur</span></div></li>
            <li><div class="icon-tile icon-tile--sm">${icon('phone')}</div>
              <div><strong>Phone</strong><span><a href="tel:${PHONE1}">80966 51111</a> · <a href="tel:${PHONE2}">80966 71111</a></span></div></li>
          </ul>
          <div class="contact__ctas">
            <a href="tel:${PHONE1}" class="btn btn--primary">${icon('phone')}Call now</a>
            <a href="${MAPS}" target="_blank" rel="noopener" class="btn btn--ghost">${icon('map')}Get directions</a>
          </div>
        </div>
        <div class="contact__map reveal">
          <iframe title="Map to Cognizant, Anantapur" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=Ramnagar%2080%20Feet%20Road%2C%20Anantapur&amp;z=15&amp;output=embed"></iframe>
        </div>
      </div>
    </section>`,
});

/* ================================================================== ABOUT */
pages.push({
  file: 'about.html', active: 'about', title: 'About us',
  description: 'Cognizant was founded in 2022 by Mr. S V Ratnakar Prasad, an acclaimed IIT Mathematics Professor, to bring top-class NEET and JEE coaching to Rayalaseema.',
  body: `
    ${pageHero({ eyebrow: 'About Cognizant', title: 'About us', lead: 'An ideal platform for serious NEET and JEE aspirants in the Rayalaseema districts.', crumbs: [] })}

    <section class="section">
      <div class="container split">
        <div class="split__media reveal">
          <img src="${UP}about-us.jpg" alt="Students in a Cognizant classroom" loading="lazy" />
          <div class="about__stat"><strong>25+</strong><span>Years of mentoring</span></div>
        </div>
        <div class="prose reveal">
          <span class="eyebrow">Our story</span>
          <h2>Founded in 2022 by an acclaimed IIT Mathematics Professor</h2>
          <p><strong>COGNIZANT</strong> was founded in 2022 by Mr. S V Ratnakar Prasad, an acclaimed IIT mathematics Professor, Mentor &amp; Coach and a seasoned academic administrator who has nurtured and mentored hundreds of students over the last 25+ years into prestigious IITs and Medical colleges.</p>
          <p>COGNIZANT Institution for NEET and JEE is moving forward with a vision to provide an ideal platform for serious aspirants in Rayalaseema districts, by bringing in top class senior faculty to the region and developing the paths to enhance students' IQ, to change their thought process, and to upgrade problem solving skills, while simultaneously mentoring them throughout their journey of success.</p>
          <p>We know that it is not an easy task, but we have planned extensively and committed to work for the perfection and to produce benchmark results and achievements in the years to come.</p>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <figure class="quote reveal">
          ${icon('quote', 'quote__mark')}
          <blockquote>Dream is not that which you see while sleeping but it is something that does not let you sleep.</blockquote>
          <figcaption>Late ex-President Dr. A.P.J. Abdul Kalam, words we strongly believe in</figcaption>
        </figure>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <div class="section__head reveal"><span class="eyebrow">Keep reading</span><h2>More about Cognizant</h2></div>
        ${relatedCards([
          ['target', 'Mission and Vision', 'What we set out to do, and how.', 'mission-vision.html'],
          ['quote', 'Chairman Message', 'A note from our Founder Chairman.', 'chairman-message.html'],
          ['users', 'Our Gurus', 'Meet the faculty behind the results.', 'gurus.html'],
        ])}
      </div>
    </section>
    ${ctaBand()}`,
});

/* ================================================================== MISSION */
pages.push({
  file: 'mission-vision.html', active: 'mission', title: 'Mission and Vision',
  description: "Cognizant's mission and vision: mentoring the right students with bright teachers, and transforming local students into global leaders.",
  body: `
    ${pageHero({ eyebrow: 'About Cognizant', title: 'Mission and Vision', crumbs: [['About Cognizant', 'about.html']] })}

    <section class="section">
      <div class="container mv">
        <article class="card mv__card reveal">
          <div class="icon-tile">${icon('target', 'ico--lg')}</div>
          <span class="eyebrow">Mission</span>
          <p class="mv__statement">Mentor right students by bright teachers in a right way is the cognizance to excel in the competition.</p>
        </article>
        <article class="card mv__card mv__card--dark reveal">
          <div class="icon-tile">${icon('compass', 'ico--lg')}</div>
          <span class="eyebrow eyebrow--light">Vision</span>
          <p class="mv__statement">Transforming our local students into global leaders.</p>
          <p>We strive to provide top-notch academic leadership combined with state-of-the-art infrastructure, rank-oriented academic planning, a full-time academic support system, one-on-one mentorship, personal counselling, and a continuous assessment and feedback system.</p>
        </article>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <div class="section__head reveal"><span class="eyebrow">How we get there</span><h2>The pillars of our vision</h2></div>
        <div class="pillars">
          ${[
            ['award', 'Top-notch academic leadership'],
            ['building', 'State-of-the-art infrastructure'],
            ['target', 'Rank-oriented academic planning'],
            ['layers', 'Full-time academic support system'],
            ['users', 'One-on-one mentorship'],
            ['brain', 'Personal counselling'],
            ['check', 'Continuous assessment and feedback'],
          ].map(([i, t]) => `<div class="pillar reveal"><div class="icon-tile icon-tile--sm">${icon(i)}</div><span>${t}</span></div>`).join('\n          ')}
        </div>
      </div>
    </section>
    ${ctaBand()}`,
});

/* ================================================================== CHAIRMAN */
pages.push({
  file: 'chairman-message.html', active: 'chairman', title: 'Chairman Message',
  description: 'A message from S V Ratnakar Prasad, Founder Chairman of Cognizant Institution.',
  body: `
    ${pageHero({ eyebrow: 'About Cognizant', title: 'Founder Chairman Message', crumbs: [['About Cognizant', 'about.html']] })}

    <section class="section">
      <div class="container">
        <article class="letter card reveal">
          ${icon('quote', 'letter__mark')}
          <div class="prose">
            <p class="letter__lead">We have founded “COGNIZANT INSTITUTION” as an <strong>opportunity</strong> to provide top-notch educational services to Rayalaseema / local students.</p>
            <p>We feel happy and proud when our students achieve admissions in top ranked universities across the nation. This coaching is not just about preparation for any examination, but it's about preparation for life itself.</p>
            <p>We understand that as a parent, <strong>you</strong> certainly want the best for your child. The Cognizant team is very happy and eager to serve your needs. We are committed to nurture and shape up the talent and intelligence of our students in the right direction. We believe that our combined efforts would bring the <strong>best</strong> out of them, not only in their careers but also in their life.</p>
            <p>Wishing you all the best.</p>
          </div>
          <footer class="letter__sign">
            <div class="avatar" aria-hidden="true">SV</div>
            <div><strong>S V Ratnakar Prasad</strong><span>Founder Chairman</span></div>
          </footer>
        </article>
      </div>
    </section>
    ${ctaBand('Talk to the Cognizant team', 'We are eager to understand your child’s goals and help them reach them.')}`,
});

/* ================================================================== PROGRAMS */
pages.push({
  file: 'programs.html', active: 'programs', title: 'Programs',
  description: 'Cognizant programs: M² (Meta Morph) two-year integrated program, E² (Eagle Eye), and PV (Pyrric Victors) long-term coaching for NEET and JEE.',
  body: `
    ${pageHero({ eyebrow: 'Programs', title: 'Our programs', lead: 'Focused NEET and JEE coaching for every stage, from Intermediate first year to long-term coaching after Class 12.' })}

    <section class="section">
      <div class="container program-list">
        <article class="card program-row reveal">
          <div class="program-row__icon">${icon('flask', 'ico--lg')}</div>
          <div class="program-row__body">
            <div class="program-row__title"><h2>M<sup>2</sup></h2><span>Meta Morph</span></div>
            <p>A two-year program integrated with Cognizant Junior College for students going from 10th into Intermediate first year. Focused coaching for JEE and NEET, with MPC or BPC.</p>
            <ul class="tags"><li>10th → Inter 1st year</li><li>2-year integrated</li><li>MPC / BPC</li><li>Admission via CAT</li></ul>
          </div>
          <a href="meta-morph.html" class="btn btn--primary">View program ${icon('arrow')}</a>
        </article>
        <article class="card program-row reveal">
          <div class="program-row__icon">${icon('eye', 'ico--lg')}</div>
          <div class="program-row__body">
            <div class="program-row__title"><h2>E<sup>2</sup></h2><span>Eagle Eye</span><span class="badge badge--soft">Coming soon</span></div>
            <p>The effective teaching methodology to be introduced soon.</p>
          </div>
          <a href="eagle-eye.html" class="btn btn--ghost">Learn more ${icon('arrow')}</a>
        </article>
        <article class="card program-row reveal">
          <div class="program-row__icon">${icon('vector', 'ico--lg')}</div>
          <div class="program-row__body">
            <div class="program-row__title"><h2>PV</h2><span>Pyrric Victors</span></div>
            <p>One-year long-term coaching for NEET / JEE, for students who have passed 12th class (second year Intermediate).</p>
            <ul class="tags"><li>12th passed</li><li>1-year long term</li><li>NEET / JEE</li><li>Admission after assessment</li></ul>
          </div>
          <a href="pyrric-victors.html" class="btn btn--primary">View program ${icon('arrow')}</a>
        </article>
      </div>
    </section>
    ${ctaBand('Not sure which program fits?', 'Call us and we will help you choose based on your year of study and goal.')}`,
});

/* ================================================================== META MORPH */
const testCard = (title, sub, parts) => {
  const total = parts.reduce((a, [, n]) => a + n, 0);
  return `<article class="card test-card reveal">
          <header><h3>${title}</h3><span class="badge badge--soft">${sub}</span></header>
          <div class="test-card__stats">
            <div><strong>75</strong><span>minutes</span></div>
            <div><strong>${total}</strong><span>questions</span></div>
            <div><strong>Objective</strong><span>format</span></div>
          </div>
          <div class="bar" role="img" aria-label="${parts.map(([s, n]) => `${s} ${n}`).join(', ')}">
            ${parts.map(([, n], i) => `<span class="bar__seg bar__seg--${i}" style="flex:${n}"></span>`).join('')}
          </div>
          <ul class="legend">${parts.map(([s, n], i) => `<li><i class="bar__seg--${i}"></i>${s}<b>${n}</b></li>`).join('')}</ul>
        </article>`;
};
pages.push({
  file: 'meta-morph.html', active: 'metamorph', title: 'M² (Meta Morph)',
  description: 'M² (Meta Morph): a two-year program integrated with Cognizant Junior College for MPC and BPC students, with focused coaching for JEE and NEET.',
  body: `
    ${pageHero({ eyebrow: 'Program', title: 'M² (Meta Morph)', lead: 'A two-year program integrated with Cognizant Junior College, with focused coaching for JEE and NEET.', crumbs: [['Programs', 'programs.html']] })}

    <section class="section">
      <div class="container split split--top">
        <div class="reveal">
          <span class="eyebrow">Who it's for</span>
          <h2 class="h2">This program is intended for</h2>
          ${lettered([
            'Students going from 10th to 11th (Inter first year)',
            'A two-year program integrated with Cognizant Junior College',
            'Students can opt for MPC or BPC',
            'Focused coaching for JEE-25 and NEET-25',
            'English and Sanskrit taught by Cognizant faculty',
            'Admission through CAT-23 (Cognizant Admission Test-23)',
          ])}
        </div>
        <aside class="card side-card reveal">
          <h3>At a glance</h3>
          <dl class="facts">
            <div><dt>Duration</dt><dd>2 years</dd></div>
            <div><dt>Streams</dt><dd>MPC / BPC</dd></div>
            <div><dt>Prepares for</dt><dd>JEE &amp; NEET</dd></div>
            <div><dt>Admission</dt><dd>Cognizant Admission Test</dd></div>
          </dl>
          <a href="tel:${PHONE1}" class="btn btn--primary btn--block">${icon('phone')}Ask about admission</a>
        </aside>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <div class="section__head reveal">
          <span class="eyebrow">Admission test</span>
          <h2>CAT – Cognizant Admission Test</h2>
          <p>A 75-minute objective test with 50 questions, depending on your stream.</p>
        </div>
        <div class="test-grid">
          ${testCard('For JEE', 'MPC', [['Chemistry', 15], ['Physics', 15], ['Mathematics', 20]])}
          ${testCard('For NEET', 'BPC', [['Chemistry', 15], ['Physics', 15], ['Biology', 15], ['Simple Mathematics', 5]])}
        </div>

        <div class="marking reveal">
          <h3>Marking scheme</h3>
          <div class="marking__grid">
            <div class="mark mark--pos"><strong>+4</strong><span>Correct answer</span></div>
            <div class="mark mark--neg"><strong>−1</strong><span>Incorrect answer</span></div>
            <div class="mark"><strong>0</strong><span>Not attempted</span></div>
          </div>
        </div>
        ${notice('<strong>Note:</strong> No admission will be taken without CAT-23.')}
      </div>
    </section>
    ${ctaBand()}`,
});

/* ================================================================== EAGLE EYE */
pages.push({
  file: 'eagle-eye.html', active: 'eagleeye', title: 'E² (Eagle Eye)',
  description: 'E² (Eagle Eye): the effective teaching methodology to be introduced soon at Cognizant.',
  body: `
    ${pageHero({ eyebrow: 'Program', title: 'E² (Eagle Eye)', lead: 'The effective teaching methodology to be introduced soon.', crumbs: [['Programs', 'programs.html']] })}

    <section class="section">
      <div class="container">
        <div class="empty card reveal">
          <div class="empty__icon">${icon('eye')}</div>
          <span class="badge badge--soft">Coming soon</span>
          <h2>Eagle Eye program will start from 2024 onwards</h2>
          <p>Call us to know the latest on the Eagle Eye program and admissions.</p>
          <div class="empty__actions">
            <a href="tel:${PHONE1}" class="btn btn--primary">${icon('phone')}Call 80966 51111</a>
            <a href="programs.html" class="btn btn--ghost">See other programs</a>
          </div>
        </div>
      </div>
    </section>`,
});

/* ================================================================== PV */
pages.push({
  file: 'pyrric-victors.html', active: 'pv', title: 'PV (Pyrric Victors)',
  description: 'PV (Pyrric Victors): one-year long-term coaching for NEET / JEE for students who have passed 12th class.',
  body: `
    ${pageHero({ eyebrow: 'Program', title: 'PV (Pyrric Victors)', lead: 'One-year long-term coaching for NEET / JEE, for students who have completed second year Intermediate.', crumbs: [['Programs', 'programs.html']] })}

    <section class="section">
      <div class="container split split--top">
        <div class="reveal">
          <span class="eyebrow">Program details</span>
          <h2 class="h2">What you need to know</h2>
          ${lettered([
            'For 12th class (Second Year Intermediate) passed students',
            'One year long-term coaching for NEET / JEE',
            'NEET (UG)-24 coaching will start from June 3rd week after NEET (UG)-23 results',
            'JEE-24 will start after JEE Advanced-23 results',
            'Direct admission only after assessment of previous result',
          ])}
        </div>
        <aside class="card side-card reveal">
          <h3>At a glance</h3>
          <dl class="facts">
            <div><dt>Eligibility</dt><dd>12th / Inter 2nd year passed</dd></div>
            <div><dt>Duration</dt><dd>1 year</dd></div>
            <div><dt>Prepares for</dt><dd>NEET / JEE</dd></div>
            <div><dt>Admission</dt><dd>After assessment of previous result</dd></div>
          </dl>
          <a href="tel:${PHONE1}" class="btn btn--primary btn--block">${icon('phone')}Ask about admission</a>
        </aside>
      </div>
    </section>
    ${ctaBand()}`,
});

/* ================================================================== WHY */
pages.push({
  file: 'why-cognizant.html', active: 'why', title: 'Why Cognizant',
  description: 'Why Cognizant: quality teaching, a proven winning process, and the Cognizant System of facilities and support.',
  body: `
    ${pageHero({ eyebrow: 'Why Cognizant', title: 'Why Cognizant', lead: 'Come visit us and explore our quality teaching, unique teaching methodologies, our winning process, and get acquainted with our system.' })}

    <section class="section">
      <div class="container">
        <div class="features">
          <a class="card feature reveal" href="the-quality.html">
            <div class="feature__img"><img src="${UP}quality.jpg" alt="" loading="lazy" /></div>
            <div class="feature__body">
              <div class="icon-tile icon-tile--sm">${icon('award')}</div>
              <h3>The Quality</h3>
              <p>Best faculty, a pattern-proof teaching methodology, comprehensive study material, enabling infrastructure and one-on-one mentorship.</p>
              <span class="link-arrow">Read more ${icon('arrow')}</span>
            </div>
          </a>
          <a class="card feature reveal" href="winning-process.html">
            <div class="feature__img feature__img--art" aria-hidden="true">${icon('trophy')}</div>
            <div class="feature__body">
              <div class="icon-tile icon-tile--sm">${icon('trophy')}</div>
              <h3>Winning Process</h3>
              <p>Improving IQ, building confidence, and enriching the ability to face competitive exams.</p>
              <span class="link-arrow">Read more ${icon('arrow')}</span>
            </div>
          </a>
          <a class="card feature reveal" href="cognizant-system.html">
            <div class="feature__img"><img src="${UP}hitech-classroom.jpg" alt="" loading="lazy" /></div>
            <div class="feature__body">
              <div class="icon-tile icon-tile--sm">${icon('layers')}</div>
              <h3>Cognizant System</h3>
              <p>Hi-tech classrooms, CBT lab, science labs, daily tests, counselling and more.</p>
              <span class="link-arrow">Read more ${icon('arrow')}</span>
            </div>
          </a>
        </div>
      </div>
    </section>
    ${ctaBand()}`,
});

/* ================================================================== QUALITY */
const QUALITY = [
  ['users', 'Best faculty', `<p>We are the only institution in this region having IITians and NITians as faculty members. Cognizant's pool of highly qualified full-time faculties will make sure you have excellent mentors for all of your subjects throughout your academic sessions.</p>`],
  ['target', 'Pattern-proof teaching methodology', checklist([
    'We teach students from fundamentals so that they can excel in JEE Main, JEE Advanced, NEET, as well as IPE boards and other engineering entrances like BITSAT, EAMCET, VITSAT etc.',
    'We teach in the classroom mode only, with top class infrastructure and facilities.',
    'No cell phone required for studies.',
    'Test patterns of JEE will be changed as per the needs in order to judge analytical ability of students along with strong fundamentals.',
    'We strive to expose our students to different patterns of questions and question papers.',
  ])],
  ['book', 'Comprehensive study material', `<p>We have made a comprehensive study material with help of top experts in this field. Along with this, daily and weekly tests plus regular homework give students a lot of exposure to different patterns of questions.</p>`],
  ['building', 'Enabling infrastructure', `<p>We firmly believe that a student's learning environment is equally important for efficient and effective output. We aim to provide the best environment with neat and clean air-conditioned classrooms to keep students stress-free and attentive.</p>`],
  ['brain', 'One-on-one counselling and mentorship', `<p>Irrespective of a student's position in the merit order, we give individual attention to every student at any point of time. Our limited batch size facilitates good direct interaction between students and faculties. We also provide separate doubt clearing sessions after classes where students can interact with faculties on a regular basis.</p>`],
];
pages.push({
  file: 'the-quality.html', active: 'quality', title: 'The Quality',
  description: 'The Quality at Cognizant: IITian and NITian faculty, pattern-proof teaching, comprehensive study material, AC classrooms and one-on-one mentorship.',
  body: `
    ${pageHero({ eyebrow: 'Why Cognizant', title: 'The Quality', lead: 'We never compromise on quality.', crumbs: [['Why Cognizant', 'why-cognizant.html']] })}

    <section class="section">
      <div class="container">
        <div class="section__head reveal"><span class="eyebrow">What we have</span><h2>Five commitments to quality</h2></div>
        <ol class="chips reveal">
          ${QUALITY.map(([, t], i) => `<li><a href="#q${i + 1}"><b>0${i + 1}</b>${t}</a></li>`).join('\n          ')}
        </ol>
        <div class="stack">
          ${QUALITY.map(([ico, t, body], i) => `
          <article class="card stack__item reveal" id="q${i + 1}">
            <div class="stack__num">0${i + 1}</div>
            <div class="stack__body">
              <div class="stack__head"><div class="icon-tile icon-tile--sm">${icon(ico)}</div><h3>${t}</h3></div>
              <div class="prose">${body}</div>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>
    ${ctaBand()}`,
});

/* ================================================================== WINNING */
const STEPS = [
  ['brain', 'Improvement of IQ level', 'Cognizant gives priority to developing the Intelligence Quotient (IQ) of its students through an analytical teaching methodology and a systematic, structured and conceptual approach. We guide our students to read a problem first, analyse and understand it properly, and then answer with the best possible technique in the shortest time. This leads to the enhancement of their mental ability and resilience to face tougher challenges ahead.'],
  ['zap', 'Enhancing confidence', 'We always encourage our students to ask HOW and WHY. We aim to transform them into inquisitive individuals. We want them to be curious about every new challenge and concept, and motivate them to ask as many questions as they can of the respective faculty member. This not only clears their fundamental concepts but also boosts their confidence at large.'],
  ['trophy', 'Enriching the ability to face competitive exams', 'On the very first day, we explain to our students the cutthroat competition they will face in their life and during the preparation. We gradually mould them stronger through daily objective tests, fortnightly tests, daily assignments and, most importantly, surprise tests. Our team of faculties evaluates and diagnoses each individual separately and gives the necessary feedback about strengths, weaknesses and corrective actions needed. This year-long grind will definitely prepare our students to face any examination challenge on the day.'],
];
pages.push({
  file: 'winning-process.html', active: 'winning', title: 'Winning Process',
  description: "Cognizant's winning process: improving IQ, enhancing confidence and enriching the ability to face competitive exams.",
  body: `
    ${pageHero({ eyebrow: 'Why Cognizant', title: 'Winning Process', lead: 'Three steps that prepare our students to face any examination challenge on the day.', crumbs: [['Why Cognizant', 'why-cognizant.html']] })}

    <section class="section">
      <div class="container">
        <ol class="timeline">
          ${STEPS.map(([ico, t, d], i) => `
          <li class="timeline__item reveal">
            <div class="timeline__marker">${icon(ico)}</div>
            <div class="card timeline__card">
              <span class="eyebrow">Step ${i + 1}</span>
              <h3>${t}</h3>
              <p>${d}</p>
            </div>
          </li>`).join('')}
        </ol>
      </div>
    </section>
    ${ctaBand()}`,
});

/* ================================================================== SYSTEM */
const SYSTEM = [
  ['hitech-classroom.jpg', 'Hi-Tech Classroom'],
  ['study-material.jpg', 'Study Material'],
  ['computer-lab.jpg', 'Computer Based Test Lab'],
  ['doubt-clarification.jpg', 'Doubt Clarification Sessions'],
  ['daily-tests.jpg', 'Daily and Periodic Tests'],
  ['test-awards.jpg', 'Periodic Test Awards'],
  ['science-labs.jpg', 'Science Labs'],
  ['career-counselling.jpg', 'Medical / Engineering Career Counselling'],
  ['parent-teacher-meeting.jpg', 'Parent Teacher Meeting at Regular Intervals'],
  ['psychological-counselling.jpg', 'Psychological Counselling'],
  ['motivation-sessions.jpg', 'Motivation Sessions by Experts'],
];
pages.push({
  file: 'cognizant-system.html', active: 'system', title: 'Cognizant System',
  description: 'The Cognizant System: hi-tech classrooms, study material, CBT lab, doubt clarification, daily tests, science labs, counselling and more.',
  body: `
    ${pageHero({ eyebrow: 'Why Cognizant', title: 'Cognizant System', lead: 'Our unique system with a wide variety of teaching methodologies helps you achieve your goals.', crumbs: [['Why Cognizant', 'why-cognizant.html']] })}

    <section class="section">
      <div class="container">
        <div class="gallery">
          ${SYSTEM.map(([img, t]) => `
          <figure class="card gallery__item reveal">
            <div class="gallery__img"><img src="${UP}${img}" alt="${t}" loading="lazy" /></div>
            <figcaption>${t}</figcaption>
          </figure>`).join('')}
        </div>
      </div>
    </section>
    ${ctaBand('See the campus for yourself', 'Visit us at Ramnagar 80 Feet Road, Anantapur, or give us a call.')}`,
});

/* ================================================================== GURUS */
const GURUS = [
  ['Mathematics', 'S V Ratnakar Prasad', 'SV', ['25 years of experience in JEE coaching', 'Produced EAMCET first rank 3 times', 'AIEEE single digit ranks 3 times', 'AIR 7 in IIT-JEE', 'Several double digit ranks in IIT-JEE and more than 450 IITians', 'Worked in ALLEN as Centre Head', 'Professor in FIITJEE', 'Sr. IIT Lecturer in Sri Chaitanya']],
  ['Mathematics', 'Vipin Kumar', 'VK', ['B.Tech from IIT Indore', 'M.Tech from MNNIT Allahabad', 'Topper in JEE Advanced 2013']],
  ['Chemistry', 'Sujit Kumar Giri', 'SG', ['B.Tech & M.Tech in Chemical Engineering from NIT Rourkela', '5 years of experience in JEE coaching']],
  ['Physics', 'Tapas Vaibhav', 'TV', ['B.Tech in Mechanical Engineering from IIT-ISM Dhanbad, 2016 batch', 'Topper in JEE Advanced 2012', 'Cracked CUSAT 12, WBJEE 12 and BITSAT 12']],
  ['Biology', 'Satya Prakash', 'SP', ['M.Sc from Andhra University', 'Topper of entrance test in University', '15 years of experience in FIITJEE and ALLEN', 'Produced more than 250 medicos']],
];
const SUBJECTS = ['Mathematics', 'Chemistry', 'Physics', 'Biology'];
pages.push({
  file: 'gurus.html', active: 'gurus', title: 'Meet Our Gurus',
  description: 'Meet the Cognizant faculty: experienced Gurus in Mathematics, Chemistry, Physics and Biology who nurture students to top NEET and JEE ranks.',
  body: `
    ${pageHero({ eyebrow: 'Faculty', title: 'Meet Our Gurus', lead: 'All of our Gurus at Cognizant have great experience in nurturing students to achieve the best ranks in NEET and JEE.' })}

    <section class="section">
      <div class="container">
        <div class="filters reveal" role="tablist" aria-label="Filter by subject">
          <button class="filter is-active" role="tab" aria-selected="true" data-filter="all">All</button>
          ${SUBJECTS.map((s) => `<button class="filter" role="tab" aria-selected="false" data-filter="${s}">${s}</button>`).join('\n          ')}
        </div>
        <div class="gurus" id="gurus" data-live="faculty">
          ${GURUS.map(([subj, name, ini, hl], i) => `
          <article class="card guru reveal${i === 0 ? ' guru--lead' : ''}" data-subject="${subj}">
            <header class="guru__head">
              <div class="avatar avatar--${SUBJECTS.indexOf(subj)}" aria-hidden="true">${ini}</div>
              <div>
                <span class="guru__subject">${subj}</span>
                <h3>Sri ${name}</h3>
                ${i === 0 ? '<span class="badge badge--amber">Founder Chairman</span>' : ''}
              </div>
            </header>
            ${checklist(hl)}
          </article>`).join('')}
        </div>
        ${notice('This is not the end of our Gurus list. More Gurus are joining us soon.', 'soft')}
      </div>
    </section>
    ${ctaBand()}`,
});

/* ================================================================== UPDATES */
pages.push({
  file: 'updates.html', active: 'updates', title: 'Updates',
  description: 'News and updates from Cognizant, Institute for NEET and JEE, Anantapur.',
  body: `
    ${pageHero({ eyebrow: 'News', title: 'Updates', lead: 'The latest news from Cognizant.' })}

    <section class="section">
      <div class="container narrow">
        <div class="updates" id="updates" data-live="updates">
          <article class="card update reveal">
            <div class="update__media"><img src="${RESULTS_SM}" alt="Cognizant JEE Advanced 2026 results poster" loading="lazy" /></div>
            <div class="update__body">
              <span class="badge badge--amber">Results</span>
              <h2>JEE Advanced 2026 results</h2>
              <p>Anantapur's record-breaking performance in JEE Advanced 2026. Heartfelt congratulations and best wishes to the students who achieved these outstanding results, to their parents, and to our faculty members.</p>
            </div>
          </article>
          <article class="card update reveal">
            <div class="update__date"><strong>26</strong><span>Jan 2023</span></div>
            <div class="update__body">
              <span class="badge badge--soft">Event</span>
              <h2>Official launch of Cognizant</h2>
              <p>Cognizant is set to launch officially on 26th January 2023 at 6.00 PM at its campus.</p>
              <ul class="meta">
                <li>${icon('cal')}26 January 2023</li>
                <li>${icon('clock')}6.00 PM</li>
                <li>${icon('pin')}Ramnagar 80 Feet Road, Opp. Ayyappaswamy Temple, Anantapur, Andhra Pradesh</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>`,
});

/* ================================================================== CAREER */
pages.push({
  file: 'career.html', active: 'career', title: 'Career Opportunities',
  description: 'Career opportunities at Cognizant, Institute for NEET and JEE, Anantapur.',
  body: `
    ${pageHero({ eyebrow: 'Careers', title: 'Career Opportunities @ Cognizant' })}

    <section class="section">
      <div class="container">
        <div class="empty card reveal">
          <div class="empty__icon">${icon('briefcase')}</div>
          <span class="badge badge--soft">Coming soon</span>
          <h2>Openings will be posted here</h2>
          <p>We are always looking for experienced faculty who want to help students reach top NEET and JEE ranks. Call us to express your interest.</p>
          <div class="empty__actions">
            <a href="tel:${PHONE1}" class="btn btn--primary">${icon('phone')}Call 80966 51111</a>
            <a href="gurus.html" class="btn btn--ghost">Meet our Gurus</a>
          </div>
        </div>
      </div>
    </section>`,
});

/* ================================================================== CONTACT */
pages.push({
  file: 'contact.html', active: 'contact', title: 'Contact us',
  description: 'Contact Cognizant, Institute for NEET and JEE: Ramnagar 80 Feet Road, Opp. Ayyappa Swamy Temple, Anantapur. Call 80966 51111 or 80966 71111.',
  body: `
    ${pageHero({ eyebrow: 'Reach us', title: 'Contact us', lead: 'Send us an enquiry, visit the campus, or give us a call. We are happy to help with admissions and programs.' })}

    <section class="section" id="enquire">
      <div class="container enquiry-wrap">
        <div class="enquiry-intro reveal">
          <span class="eyebrow">Admissions enquiry</span>
          <h2 class="h2">Tell us about the student</h2>
          <p>Fill in the form and our team will call you back about programs, the Cognizant Admission Test and fees.</p>
          ${checklist(['We call back on the number you give us', 'Your details are only used to answer your enquiry', 'Prefer to talk now? Call 80966 51111'])}
        </div>
        <form class="card enquiry reveal" id="enquiryForm" novalidate>
          <div class="field">
            <label for="f-student">Student name <span aria-hidden="true">*</span></label>
            <input id="f-student" name="student_name" type="text" autocomplete="name" required minlength="2" maxlength="100" />
            <p class="field__error" id="e-student"></p>
          </div>
          <div class="field">
            <label for="f-parent">Parent / guardian name</label>
            <input id="f-parent" name="parent_name" type="text" maxlength="100" />
          </div>
          <div class="field-row">
            <div class="field">
              <label for="f-phone">Mobile number <span aria-hidden="true">*</span></label>
              <input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="e.g. 98765 43210" />
              <p class="field__error" id="e-phone"></p>
            </div>
            <div class="field">
              <label for="f-email">Email</label>
              <input id="f-email" name="email" type="email" autocomplete="email" maxlength="200" />
              <p class="field__error" id="e-email"></p>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="f-program">Program</label>
              <select id="f-program" name="program_slug" data-live="programs">
                <option value="">Not sure yet</option>
                <option value="meta-morph">M² (Meta Morph)</option>
                <option value="eagle-eye">E² (Eagle Eye)</option>
                <option value="pyrric-victors">PV (Pyrric Victors)</option>
              </select>
            </div>
            <div class="field">
              <label for="f-class">Current class</label>
              <select id="f-class" name="class_year">
                <option value="">Select</option>
                <option>10th</option>
                <option>Inter 1st year</option>
                <option>Inter 2nd year</option>
                <option>12th passed</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="f-message">Message</label>
            <textarea id="f-message" name="message" rows="4" maxlength="2000" placeholder="Anything you would like us to know"></textarea>
          </div>
          <div class="field field--hp" aria-hidden="true">
            <label for="f-website">Leave this empty</label>
            <input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off" />
          </div>
          <button type="submit" class="btn btn--primary btn--block">Send enquiry ${icon('arrow')}</button>
          <div class="form-status" id="formStatus" role="status" aria-live="polite"></div>
        </form>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <div class="contact-cards">
          <a class="card contact-card reveal" href="tel:${PHONE1}">
            <div class="icon-tile">${icon('phone', 'ico--lg')}</div>
            <h3>Call us</h3>
            <p>80966 51111</p>
            <span class="link-arrow">Call now ${icon('arrow')}</span>
          </a>
          <a class="card contact-card reveal" href="tel:${PHONE2}">
            <div class="icon-tile">${icon('phone', 'ico--lg')}</div>
            <h3>Alternate number</h3>
            <p>80966 71111</p>
            <span class="link-arrow">Call now ${icon('arrow')}</span>
          </a>
          <a class="card contact-card reveal" href="${MAPS}" target="_blank" rel="noopener">
            <div class="icon-tile">${icon('pin', 'ico--lg')}</div>
            <h3>Visit the campus</h3>
            <p>Ramnagar 80 Feet Road, Opp. to Ayyappa Swamy Temple, Anantapur</p>
            <span class="link-arrow">Get directions ${icon('arrow')}</span>
          </a>
        </div>
        <div class="contact__map contact__map--wide reveal">
          <iframe title="Map to Cognizant, Anantapur" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=Ramnagar%2080%20Feet%20Road%2C%20Anantapur&amp;z=15&amp;output=embed"></iframe>
        </div>
      </div>
    </section>`,
});

module.exports = pages;
