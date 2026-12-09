-- =====================================================================
-- Cognizant – Institute for NEET and JEE
-- Supabase schema for the website in website/
--
-- Run this FIRST in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- Then run seed.sql. Safe to re-run: objects are created only if missing,
-- and policies are dropped and recreated.
--
-- Tables
--   programs     – courses shown on the site and in the enquiry form
--   faculty      – "Our Gurus"
--   updates      – news, events and results
--   enquiries    – submissions from the website's enquiry form
--   site_admins  – which logged-in Supabase users may manage everything
--
-- Access rules (Row Level Security)
--   Public visitors (anon key): read PUBLISHED programs/faculty/updates,
--                               and INSERT an enquiry. Nothing else.
--   Admins (rows in public.site_admins): full read/write on every table.
-- =====================================================================

-- ---------- safety check: never touch tables that belong to something else ----------
-- If a table with one of these names already exists but was not made by this
-- script (it lacks this script's columns), stop before changing anything.
do $$
declare
  t record;
  missing text;
begin
  for t in
    select * from (values
      ('programs',    array['slug', 'code', 'name', 'summary', 'status', 'is_published']),
      ('faculty',     array['name', 'initials', 'subject', 'highlights', 'is_published']),
      ('updates',     array['kind', 'title', 'body', 'event_date', 'published_at', 'is_published']),
      ('enquiries',   array['student_name', 'phone', 'program_slug', 'class_year', 'status', 'staff_notes']),
      ('site_admins', array['user_id', 'note'])
    ) as v(tbl, cols)
  loop
    if to_regclass('public.' || t.tbl) is not null then
      select string_agg(c, ', ') into missing
      from unnest(t.cols) as c
      where not exists (
        select 1 from information_schema.columns ic
        where ic.table_schema = 'public' and ic.table_name = t.tbl and ic.column_name = c
      );
      if missing is not null then
        raise exception 'Stopped: a table named public.% already exists in this project and was not made by this script (it has no column(s): %). Nothing was changed. Use a new Supabase project for the website, or rename that table first.', t.tbl, missing;
      end if;
    end if;
  end loop;
end;
$$;

-- ---------- helpers ----------
create or replace function public.cg_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ---------- site_admins ----------
create table if not exists public.site_admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  note       text,
  created_at timestamptz not null default now()
);

-- True when the current logged-in user is listed in public.site_admins.
-- SECURITY DEFINER so it can read admins without exposing that table.
create or replace function public.cg_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.site_admins a where a.user_id = auth.uid());
$$;

-- ---------- programs ----------
create table if not exists public.programs (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique check (slug ~ '^[a-z0-9-]+$'),
  code         text not null,                 -- e.g. 'M²', 'E²', 'PV'
  name         text not null,                 -- e.g. 'Meta Morph'
  summary      text not null,
  status       text not null default 'open' check (status in ('open', 'coming_soon', 'closed')),
  page_url     text,                          -- link to the program page on the site
  sort_order   int  not null default 0,
  is_published boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ---------- faculty ----------
create table if not exists public.faculty (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  initials     text not null check (char_length(initials) between 1 and 3),
  subject      text not null check (subject in ('Mathematics', 'Chemistry', 'Physics', 'Biology')),
  role         text,                           -- e.g. 'Founder Chairman'
  photo_url    text,                           -- optional; initials are shown when empty
  highlights   text[] not null default '{}',
  sort_order   int  not null default 0,
  is_published boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ---------- updates ----------
create table if not exists public.updates (
  id           uuid primary key default gen_random_uuid(),
  kind         text not null default 'news' check (kind in ('news', 'event', 'results')),
  title        text not null,
  body         text not null default '',
  event_date   date,
  event_time   text,
  location     text,
  image_url    text,
  published_at timestamptz not null default now(),
  is_published boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ---------- enquiries ----------
create table if not exists public.enquiries (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  student_name text not null check (char_length(btrim(student_name)) between 2 and 100),
  parent_name  text check (parent_name is null or char_length(parent_name) <= 100),
  phone        text not null,               -- rule: enquiries_phone_check below
  email        text check (email is null or (char_length(email) <= 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')),
  program_slug text references public.programs (slug) on update cascade on delete set null,
  class_year   text check (class_year is null or class_year in ('10th', 'Inter 1st year', 'Inter 2nd year', '12th passed', 'Other')),
  message      text check (message is null or char_length(message) <= 2000),
  source_page  text check (source_page is null or char_length(source_page) <= 200),
  status       text not null default 'new' check (status in ('new', 'contacted', 'admitted', 'closed')),
  staff_notes  text,
  updated_at   timestamptz not null default now()
);

-- Phone rule: an Indian mobile number, 10 digits starting 6-9, optionally written
-- with +91 / 91 / 0 in front and with spaces, dashes or brackets. Same rule as the
-- website form (script.js). Replaced on every run so existing projects get updates;
-- NOT VALID keeps any older rows that don't match, and applies to new enquiries.
alter table public.enquiries drop constraint if exists enquiries_phone_check;
alter table public.enquiries add constraint enquiries_phone_check check (
  char_length(phone) <= 20
  and phone ~ '^[0-9+() -]+$'
  and regexp_replace(phone, '[ ()-]', '', 'g') ~ '^(\+?91|0)?[6-9][0-9]{9}$'
) not valid;

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx     on public.enquiries (status);
create index if not exists faculty_sort_idx         on public.faculty (sort_order);
create index if not exists updates_published_idx    on public.updates (published_at desc);
create index if not exists programs_sort_idx        on public.programs (sort_order);

-- ---------- updated_at triggers ----------
drop trigger if exists programs_updated_at  on public.programs;
drop trigger if exists faculty_updated_at   on public.faculty;
drop trigger if exists updates_updated_at   on public.updates;
drop trigger if exists enquiries_updated_at on public.enquiries;
create trigger programs_updated_at  before update on public.programs  for each row execute function public.cg_set_updated_at();
create trigger faculty_updated_at   before update on public.faculty   for each row execute function public.cg_set_updated_at();
create trigger updates_updated_at   before update on public.updates   for each row execute function public.cg_set_updated_at();
create trigger enquiries_updated_at before update on public.enquiries for each row execute function public.cg_set_updated_at();

-- ---------- Row Level Security ----------
alter table public.site_admins    enable row level security;
alter table public.programs  enable row level security;
alter table public.faculty   enable row level security;
alter table public.updates   enable row level security;
alter table public.enquiries enable row level security;

-- Table privileges (RLS below decides which rows)
revoke all on public.site_admins, public.programs, public.faculty, public.updates, public.enquiries from anon, authenticated;
grant select on public.programs, public.faculty, public.updates to anon, authenticated;
grant insert (student_name, parent_name, phone, email, program_slug, class_year, message, source_page)
  on public.enquiries to anon, authenticated;
grant select, insert, update, delete on public.programs, public.faculty, public.updates, public.enquiries to authenticated;
grant select on public.site_admins to authenticated;
grant execute on function public.cg_is_admin() to anon, authenticated;

-- admins: an admin can see the admin list; changes are made in the SQL editor
drop policy if exists "site_admins: admins can read" on public.site_admins;
create policy "site_admins: admins can read" on public.site_admins
  for select to authenticated using (public.cg_is_admin());

-- programs / faculty / updates: public reads published rows, admins do everything
drop policy if exists "programs: public read published" on public.programs;
drop policy if exists "programs: admin all"             on public.programs;
create policy "programs: public read published" on public.programs
  for select to anon, authenticated using (is_published);
create policy "programs: admin all" on public.programs
  for all to authenticated using (public.cg_is_admin()) with check (public.cg_is_admin());

drop policy if exists "faculty: public read published" on public.faculty;
drop policy if exists "faculty: admin all"             on public.faculty;
create policy "faculty: public read published" on public.faculty
  for select to anon, authenticated using (is_published);
create policy "faculty: admin all" on public.faculty
  for all to authenticated using (public.cg_is_admin()) with check (public.cg_is_admin());

drop policy if exists "updates: public read published" on public.updates;
drop policy if exists "updates: admin all"             on public.updates;
create policy "updates: public read published" on public.updates
  for select to anon, authenticated using (is_published and published_at <= now());
create policy "updates: admin all" on public.updates
  for all to authenticated using (public.cg_is_admin()) with check (public.cg_is_admin());

-- enquiries: anyone may submit a new one; only admins may read or change them
drop policy if exists "enquiries: public submit" on public.enquiries;
drop policy if exists "enquiries: admin all"     on public.enquiries;
create policy "enquiries: public submit" on public.enquiries
  for insert to anon, authenticated with check (status = 'new' and staff_notes is null);
create policy "enquiries: admin all" on public.enquiries
  for all to authenticated using (public.cg_is_admin()) with check (public.cg_is_admin());
