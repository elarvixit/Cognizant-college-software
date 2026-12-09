# Running the Cognizant website with Supabase

The website in `website/` is plain HTML, CSS and JavaScript. Supabase is the
database behind it:

| What | Where it lives | Who can change it |
|---|---|---|
| Enquiries from the Contact page form | `enquiries` table | Visitors can only **send** one; only staff can read them |
| Faculty on "Meet Our Gurus" | `faculty` table | Staff |
| News and results on "Updates" | `updates` table | Staff |
| Program list in the enquiry form | `programs` table | Staff |

If Supabase isn't set up or can't be reached, the site still works. It shows the
content built into the pages, and the form asks visitors to call instead.

---

## 1. Create the database (about 5 minutes)

1. Sign in at <https://supabase.com> and click **New project**. Pick a name, a
   database password (keep it safe) and the **Mumbai (ap-south-1)** region.
2. Open **SQL Editor → New query**, paste all of [`schema.sql`](schema.sql) and click **Run**.
3. Open another new query, paste all of [`seed.sql`](seed.sql) and click **Run**.
   This adds the current programs, the 5 Gurus and the 2 updates from the live site.

Both files can safely be run again; they won't create duplicates.

**Using a project that already has other tables?** The script only creates its own
tables (`programs`, `faculty`, `updates`, `enquiries`, `site_admins`) and `cg_`-named
helper functions, and leaves everything else alone. If one of those table names is
already used by something else, it stops before changing anything and names the table.
A separate Supabase project just for the website is still the cleanest choice.

## 2. Connect the website

1. In Supabase, open **Project Settings → API**.
2. Copy the **Project URL** and the **anon public** key into [`website/config.js`](../website/config.js), then commit and push:

   ```js
   window.COGNIZANT_SUPABASE = {
     url: 'https://abcdefghijklm.supabase.co',
     anonKey: 'eyJhbGciOi...',
   };
   ```

   The anon key is meant to be public: the database rules only let it read published
   content and send enquiries. **Never** put the `service_role` key in the website.

## 3. Put the website online

**Vercel (recommended):**

1. At <https://vercel.com>, click **Add New → Project** and import the
   **Cognizant-college-software** repository.
2. Leave **Root Directory** empty (the repository root) and **Framework Preset** as
   **Other**. The `vercel.json` in the repository tells Vercel to publish only the
   `website/` folder, with no build step.
3. Click **Deploy**. Every push to `main` on GitHub redeploys automatically.

If the project was already set up with a Root Directory such as `main` or
`main/new-design`, clear it under **Settings → Build and Deployment → Root Directory**
and redeploy.

**Other hosts:** upload the contents of `website/` to Netlify
(<https://app.netlify.com/drop>), Cloudflare Pages, or your current hosting's file
manager.

Then point the cognizantap.in domain at the new host (the host's "custom domain" page
shows the DNS records to add). Until you switch the domain, the old WordPress site
stays live.

## 4. Day-to-day use

Staff sign in at <https://supabase.com> and open **Table Editor**:

- **See enquiries:** open `enquiries`. Newest first: sort by `created_at`. Set `status` to
  `contacted`, `admitted` or `closed` and add `staff_notes` as you follow up.
- **Add or edit a Guru:** open `faculty`. `highlights` is a list (one line each).
  Set `is_published` to false to hide someone without deleting them. `sort_order`
  sets the order on the page. The person with a `role` (e.g. Founder Chairman) gets the
  large card.
- **Post an update:** add a row to `updates` with `kind` = `news`, `event` or `results`.
  For an event, fill `event_date`, `event_time` and `location`. For a picture, put its
  address in `image_url`. A future `published_at` hides it until that time.
- **Programs:** change `status` to `open`, `coming_soon` or `closed`. Closed programs
  are removed from the enquiry form.

Changes show on the website straight away, with no rebuild.

### Optional: email when an enquiry arrives

In Supabase: **Database → Webhooks → Create** on the `enquiries` table (Insert event),
sending to an email or WhatsApp service such as Zapier, Make or Pipedream.

### Optional: staff accounts for a future admin page

The database already supports logged-in admins (`site_admins` table). To add one: create the
user under **Authentication → Users**, then run in the SQL Editor:

```sql
insert into public.site_admins (user_id, note)
select id, 'Office staff' from auth.users where email = 'staff@example.com'
on conflict do nothing;
```

The Supabase dashboard (Table Editor) does not need this; anyone with access to the
Supabase project can already see everything there.

## Editing the page text itself

The text on the other pages (About, Programs, Why Cognizant and so on) is in
`source/src/pages.js`. After editing it, run `node source/build.js` from the repository
root to regenerate the HTML files in `website/`.
