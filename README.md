# Cognizant – Institute for NEET and JEE: website

The new website for Cognizant, Anantapur. It is a fast, mobile-friendly static site that
uses Supabase as its database (enquiries, faculty, updates, programs).

## What's where

```
website/      The website itself. This is the only folder that gets published.
              16 pages, styles.css, script.js, images/, and config.js (Supabase keys).
source/       Where the page text lives (src/pages.js, src/layout.js).
              Run `node source/build.js` to regenerate the pages in website/.
supabase/     Database setup: schema.sql, seed.sql and the setup guide.
wordpress/    For the current WordPress site (cognizantap.in):
              cognizant-modern.css   paste into Appearance → Customize → Additional CSS
              live-site-copy/        copy of the live site with that CSS, for previewing it
vercel.json   Tells Vercel to publish website/ with no build step.
```

## Getting it live

1. **Database:** follow [supabase/README.md](supabase/README.md): create a Supabase project,
   run `schema.sql`, then `seed.sql`.
2. **Connect:** put the Supabase Project URL and **anon** key in
   [website/config.js](website/config.js), then commit and push.
3. **Deploy:** import this repository in Vercel. Leave Root Directory empty and the
   framework as **Other**; `vercel.json` handles the rest.
4. **Domain:** add cognizantap.in under the Vercel project's **Settings → Domains** and
   update DNS at your registrar. The WordPress site stays live until you do.

## Common edits

| To change | Do this |
|---|---|
| Faculty, updates, programs | Edit the rows in Supabase's Table Editor. Shows immediately. |
| See enquiries | Supabase → Table Editor → `enquiries` |
| Text on other pages | Edit `source/src/pages.js`, run `node source/build.js`, push |
| Colours, spacing, layout | Edit `website/styles.css`, push |
| Images | Add to `website/images/`, push |

Every push to `main` redeploys the site on Vercel.

## Previewing locally

Run this from the repository root, then open <http://localhost:8080>:

```
npx serve website -l 8080
```
