// =====================================================================================
// Content for the premium homepage and the Results, Campus Life and Admissions pages.
//
// RULE: everything shown to visitors here is real, taken from the live cognizantap.in
// pages or the institute's own JEE Advanced 2026 results poster (source noted beside each
// item). Nothing is invented.
//
// PLACEHOLDERS: sections the site does not have content for yet (hostel, dining, sports,
// testimonials, NEET results, ...) are written with `ph(...)`. They are left out of the
// built pages while SHOW_PLACEHOLDERS is false. Set it to true and run
// `node source/build.js` to preview the full layout with labelled "to be supplied" blocks.
//
// TO FILL A PLACEHOLDER: replace the ph(...) item with real content and rebuild.
// What management still needs to supply is listed in MANAGEMENT_TODO at the bottom.
// =====================================================================================

// Or preview once without editing: SHOW_PLACEHOLDERS=1 node source/build.js (then rebuild normally).
const SHOW_PLACEHOLDERS = false || process.env.SHOW_PLACEHOLDERS === '1';

/** Placeholder wrapper: returns '' unless SHOW_PLACEHOLDERS is on. */
const ph = (label, html = '') => (SHOW_PLACEHOLDERS
  ? `<div class="ph" role="note"><span class="ph__tag">To be supplied by management</span><strong>${label}</strong>${html}</div>`
  : '');

// --- JEE Advanced 2026 achievers --- source: results-jee-advanced-2026.jpg (institute poster).
// The poster says "including all categories", so ranks are shown with that wording.
// Roll numbers on the poster are deliberately not published here.
const ACHIEVERS_2026 = [
  { rank: 201, name: 'G Sushal', photo: 'g-sushal' },
  { rank: 686, name: 'R Jaswanth Kumar', photo: 'r-jaswanth-kumar' },
  { rank: 855, name: 'S Tharun', photo: 's-tharun' },
  { rank: 918, name: 'M Sai Sahasra', photo: 'm-sai-sahasra' },
  { rank: 2686, name: 'V N Shoban', photo: 'v-n-shoban' },
  { rank: 3802, name: 'Sahik Mohammad Aman', photo: 'sahik-mohammad-aman' },
  { rank: 4442, name: 'K Teja Jyothi', photo: 'k-teja-jyothi' },
  { rank: 4456, name: 'B Balaji', photo: 'b-balaji' },
  { rank: 5510, name: 'V Mani Deepika', photo: 'v-mani-deepika' },
  { rank: 18420, name: 'U Lohith Reddy', photo: 'u-lohith-reddy' },
];

// Figures derived only from the list above and the Chairman's published profile.
const STATS = [
  { value: ACHIEVERS_2026.length, label: 'Students on our JEE Advanced 2026 results' },
  { value: Math.min(...ACHIEVERS_2026.map((a) => a.rank)), label: 'Best JEE Advanced 2026 rank', prefix: 'Rank ' },
  { value: ACHIEVERS_2026.filter((a) => a.rank < 1000).length, label: 'Ranks under 1,000' },
  { value: 25, suffix: '+', label: 'Years of JEE coaching by our Founder Chairman' },
];

// --- Why choose us --- sources: The Quality, Winning Process, Cognizant System,
// Mission and Vision, Our Gurus pages.
// The homepage shows the first HOME_REASONS of these; keep the strongest at the top.
const HOME_REASONS = 5;
const STRENGTHS = [
  { icon: 'users', title: 'IITian and NITian faculty', text: 'The only institution in this region with IITians and NITians as full-time faculty.', big: true },
  { icon: 'award', title: 'Led by a 25-year JEE mentor', text: 'Founder Chairman S V Ratnakar Prasad: 25 years in JEE coaching, with more than 450 IITians to his record.' },
  { icon: 'brain', title: 'One-on-one mentoring', text: 'Individual attention for every student, irrespective of their position in the merit order.' },
  { icon: 'layers', title: 'Integrated JEE / NEET with Inter', text: 'M² runs alongside Cognizant Junior College, MPC or BPC, for two focused years.' },
  { icon: 'cal', title: 'Daily, fortnightly and surprise tests', text: 'Every student is evaluated and given feedback on strengths, weaknesses and next steps.' },
  { icon: 'target', title: 'Pattern-proof teaching', text: 'Strong fundamentals for JEE Main, Advanced, NEET, IPE and other entrances.' },
  { icon: 'zap', title: 'Doubt clearing after class', text: 'Separate sessions after classes, where students interact with faculty on a regular basis.' },
  { icon: 'users', title: 'Limited batch size', text: 'Small batches keep direct interaction between students and faculty.' },
  { icon: 'building', title: 'AC classrooms and labs', text: 'Hi-tech classrooms, a computer-based test lab and science labs.' },
  { icon: 'check', title: 'Focus, without phones', text: 'Classroom-mode teaching: no cell phone is needed for studies.' },
];

// --- How progress is monitored --- sources: Winning Process, Cognizant System, Mission and Vision.
const MONITORING = [
  ['cal', 'Daily objective tests', 'and daily assignments'],
  ['clock', 'Fortnightly tests', 'plus surprise tests'],
  ['award', 'Periodic test awards', 'for test performance'],
  ['users', 'Parent–teacher meetings', 'at regular intervals'],
  ['brain', 'Personal and psychological counselling', 'and motivation sessions by experts'],
  ['check', 'Continuous assessment', 'with individual feedback'],
];

// --- Campus --- source: Cognizant System page photos.
const CAMPUS = [
  { img: 'hitech-classroom.jpg', title: 'Hi-Tech Classroom', cat: 'Learning', feature: true },
  { img: 'computer-lab.jpg', title: 'Computer Based Test Lab', cat: 'Learning' },
  { img: 'science-labs.jpg', title: 'Science Labs', cat: 'Learning' },
  { img: 'study-material.jpg', title: 'Study Material', cat: 'Learning' },
  { img: 'doubt-clarification.jpg', title: 'Doubt Clarification Sessions', cat: 'Learning' },
  { img: 'daily-tests.jpg', title: 'Daily and Periodic Tests', cat: 'Assessment' },
  { img: 'test-awards.jpg', title: 'Periodic Test Awards', cat: 'Assessment' },
  { img: 'career-counselling.jpg', title: 'Medical / Engineering Career Counselling', cat: 'Guidance' },
  { img: 'psychological-counselling.jpg', title: 'Psychological Counselling', cat: 'Guidance' },
  { img: 'motivation-sessions.jpg', title: 'Motivation Sessions by Experts', cat: 'Guidance' },
  { img: 'parent-teacher-meeting.jpg', title: 'Parent Teacher Meetings', cat: 'Guidance' },
];
const CAMPUS_PLACEHOLDERS = ['Hostel facilities', 'Dining and food', 'Library', 'Sports facilities', 'Auditorium', 'Virtual campus tour (video)'];

// --- Admission journey --- sources: M², PV and Contact pages.
const ADMISSION_STEPS = [
  { title: 'Enquire', text: 'Send an enquiry or call 80966 51111. Our team calls back to understand the student’s goal.' },
  { title: 'Choose the programme', text: 'M² after 10th, PV after 12th. We help you pick the right fit.' },
  { title: 'Assessment', text: 'M²: the Cognizant Admission Test (CAT). PV: assessment of the previous result.' },
  { title: 'Join Cognizant', text: 'Complete admission and begin the journey to JEE / NEET.' },
];

// --- FAQ --- every answer comes from the live site.
const FAQ = [
  ['Which programmes does Cognizant offer?', 'M² (Meta Morph), a two-year programme integrated with Cognizant Junior College for students moving from 10th to Inter first year; PV (Pyrric Victors), one-year long-term NEET / JEE coaching for students who have passed 12th; and E² (Eagle Eye), to be introduced soon.'],
  ['Can students choose MPC or BPC?', 'Yes. In M², students can opt for MPC (towards JEE) or BPC (towards NEET).'],
  ['How do I get admission to M²?', 'Admission is through the Cognizant Admission Test (CAT). No admission is taken without CAT.'],
  ['What is the CAT exam pattern?', 'A 75-minute objective test with 50 questions. JEE (MPC): Chemistry 15, Physics 15, Mathematics 20. NEET (BPC): Chemistry 15, Physics 15, Biology 15, Simple Mathematics 5. +4 for a correct answer, −1 for an incorrect one, 0 if not attempted.'],
  ['How does admission to PV work?', 'Direct admission after an assessment of the student’s previous result.'],
  ['How is my child’s progress tracked?', 'Through daily objective tests, fortnightly and surprise tests, daily assignments and continuous assessment. Faculty diagnose each student’s strengths and weaknesses and give feedback, and parent–teacher meetings are held at regular intervals.'],
  ['Do students need a phone for studies?', 'No. Teaching is in classroom mode only, and no cell phone is required for studies.'],
  ['Where is the campus?', 'Ramnagar 80 Feet Road, opposite Ayyappa Swamy Temple, Anantapur. Call 80966 51111 or 80966 71111.'],
];
const FAQ_PLACEHOLDERS = ['Hostel, food and safety arrangements', 'Fee structure and scholarships', 'Class timings and the academic calendar'];

// What the site still needs from management (shown nowhere; a checklist for the team).
const MANAGEMENT_TODO = [
  'High-resolution campus photos (current photos are about 300px wide)',
  'Hostel, dining, library, sports and auditorium details and photos',
  'JEE Main, NEET and Board results, by year',
  'Parent and student testimonials (with written consent)',
  'Principal’s message and photo',
  'Faculty photos',
  'Fees, scholarships and the admission calendar',
  'Student life and activities photos',
];

module.exports = {
  SHOW_PLACEHOLDERS, ph, ACHIEVERS_2026, STATS, STRENGTHS, HOME_REASONS, MONITORING, CAMPUS, CAMPUS_PLACEHOLDERS,
  ADMISSION_STEPS, FAQ, FAQ_PLACEHOLDERS, MANAGEMENT_TODO,
};
