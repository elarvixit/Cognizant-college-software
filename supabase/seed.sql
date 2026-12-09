-- =====================================================================
-- Cognizant – starting content (taken from cognizantap.in)
-- Run AFTER schema.sql. Safe to re-run: existing rows are left alone
-- (programs are matched by slug, other rows by their fixed id).
-- =====================================================================

-- ---------- programs ----------
insert into public.programs (slug, code, name, summary, status, page_url, sort_order) values
  ('meta-morph', 'M²', 'Meta Morph',
   'A two-year program integrated with Cognizant Junior College for students going from 10th into Intermediate first year. Focused coaching for JEE and NEET, with MPC or BPC.',
   'open', 'meta-morph.html', 1),
  ('eagle-eye', 'E²', 'Eagle Eye',
   'The effective teaching methodology to be introduced soon.',
   'coming_soon', 'eagle-eye.html', 2),
  ('pyrric-victors', 'PV', 'Pyrric Victors',
   'One-year long-term coaching for NEET / JEE, for students who have passed 12th class (second year Intermediate).',
   'open', 'pyrric-victors.html', 3)
on conflict (slug) do nothing;

-- ---------- faculty ----------
insert into public.faculty (id, name, initials, subject, role, highlights, sort_order) values
  ('11111111-0000-4000-8000-000000000001', 'S V Ratnakar Prasad', 'SV', 'Mathematics', 'Founder Chairman', array[
     '25 years of experience in JEE coaching',
     'Produced EAMCET first rank 3 times',
     'AIEEE single digit ranks 3 times',
     'AIR 7 in IIT-JEE',
     'Several double digit ranks in IIT-JEE and more than 450 IITians',
     'Worked in ALLEN as Centre Head',
     'Professor in FIITJEE',
     'Sr. IIT Lecturer in Sri Chaitanya'], 1),
  ('11111111-0000-4000-8000-000000000002', 'Vipin Kumar', 'VK', 'Mathematics', null, array[
     'B.Tech from IIT Indore',
     'M.Tech from MNNIT Allahabad',
     'Topper in JEE Advanced 2013'], 2),
  ('11111111-0000-4000-8000-000000000003', 'Sujit Kumar Giri', 'SG', 'Chemistry', null, array[
     'B.Tech & M.Tech in Chemical Engineering from NIT Rourkela',
     '5 years of experience in JEE coaching'], 3),
  ('11111111-0000-4000-8000-000000000004', 'Tapas Vaibhav', 'TV', 'Physics', null, array[
     'B.Tech in Mechanical Engineering from IIT-ISM Dhanbad, 2016 batch',
     'Topper in JEE Advanced 2012',
     'Cracked CUSAT 12, WBJEE 12 and BITSAT 12'], 4),
  ('11111111-0000-4000-8000-000000000005', 'Satya Prakash', 'SP', 'Biology', null, array[
     'M.Sc from Andhra University',
     'Topper of entrance test in University',
     '15 years of experience in FIITJEE and ALLEN',
     'Produced more than 250 medicos'], 5)
on conflict (id) do nothing;

-- ---------- updates ----------
insert into public.updates (id, kind, title, body, event_date, event_time, location, image_url, published_at) values
  ('22222222-0000-4000-8000-000000000001', 'results', 'JEE Advanced 2026 results',
   'Anantapur''s record-breaking performance in JEE Advanced 2026. Heartfelt congratulations and best wishes to the students who achieved these outstanding results, to their parents, and to our faculty members.',
   null, null, null, 'images/results-jee-advanced-2026-720.jpg', '2026-06-01 00:00:00+05:30'), -- month the results poster was published
  ('22222222-0000-4000-8000-000000000002', 'event', 'Official launch of Cognizant',
   'Cognizant is set to launch officially on 26th January 2023 at 6.00 PM at its campus.',
   '2023-01-26', '6.00 PM', 'Ramnagar 80 Feet Road, Opp. Ayyappaswamy Temple, Anantapur, Andhra Pradesh',
   null, '2023-01-20 00:00:00+05:30')
on conflict (id) do nothing;

-- ---------- make yourself an admin ----------
-- 1. Supabase Dashboard > Authentication > Users > Add user (your email + a password).
-- 2. Then run this, with that email:
--
--   insert into public.site_admins (user_id, note)
--   select id, 'Site admin' from auth.users where email = 'you@example.com'
--   on conflict do nothing;
