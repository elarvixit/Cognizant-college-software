# Enquiry notifications in the Cognizant Android app

Two kinds of notification:

| Who | What they see | Needs |
|---|---|---|
| **Parent / student** who sends an enquiry in the app | "Enquiry received. We will call you back soon." on their own phone | Nothing more. Works as soon as the website update is live. |
| **College staff** who sign in once in the app (footer link **Staff sign-in**) | "New enquiry: *student name*" within seconds, with parent name, phone, programme, class and message, and a **Call** button | The one-time setup below |

Nothing in the database tables changes. Staff accounts use the existing `site_admins` table,
and alerts are triggered by a Supabase **Database Webhook**, which only *reads* each new
enquiry.

Your two private values (webhook secret and staff channel name) are in
`C:\Users\<you>\android-build\keys\supabase-secrets.txt`. Keep them private.

---

## Step 1 — Firebase project (about 5 minutes)

1. Go to <https://console.firebase.google.com>, sign in with a Google account the college controls, and click **Create a project**. Name it `Cognizant`. Google Analytics is not needed.
2. In the project, click the **Android** icon (**Add app**).
   - **Android package name:** `in.cognizantap.app` (exactly this)
   - **App nickname:** Cognizant
   - Click **Register app**, then **Download google-services.json**.
3. Put that file at `android-app/app/google-services.json` (it is kept out of Git).
4. Still in Firebase: ⚙️ **Project settings → Service accounts → Generate new private key**. A `.json` file downloads. **This is a password-level secret**: don't email it or put it in the project folder. You'll paste it into Supabase in step 2.

## Step 2 — Supabase functions and secrets

In the Supabase dashboard for this project:

1. **Edge Functions → Secrets → Add new secret** — add three:
   - `WEBHOOK_SECRET` — the value from `supabase-secrets.txt`
   - `STAFF_TOPIC` — the value from `supabase-secrets.txt`
   - `FCM_SERVICE_ACCOUNT` — open the service-account `.json` from step 1.4 in Notepad, copy **all** of it, paste as the value
2. **Edge Functions → Deploy a new function → Via Editor**, twice:
   - Name `staff-topic`, paste the contents of `supabase/functions/staff-topic/index.ts`, **Deploy**. Leave **Verify JWT** **on**.
   - Name `notify-enquiry`, paste `supabase/functions/notify-enquiry/index.ts`, **Deploy**. Then open its **Details** and turn **Verify JWT** **off** (the webhook proves itself with the secret header instead).

   (Or, with the Supabase CLI: `supabase functions deploy staff-topic` and
   `supabase functions deploy notify-enquiry --no-verify-jwt`.)

## Step 3 — Webhook

**Database → Webhooks → Create a new hook**

- **Name:** `enquiry-alert`
- **Table:** `enquiries` — **Events:** ☑ Insert only
- **Type:** Supabase Edge Functions → `notify-enquiry`, method `POST`
- **HTTP Headers → Add header:** `x-webhook-secret` = the `WEBHOOK_SECRET` value
- **Create webhook**

## Step 4 — Staff accounts

For each staff member who should get alerts:

1. **Authentication → Users → Add user → Create new user** — their email and a password (they can change it later). Tick **Auto confirm user**.
2. **SQL Editor**, run (with their email):

   ```sql
   insert into public.site_admins (user_id, note)
   select id, 'Enquiry alerts' from auth.users where email = 'staff@example.com'
   on conflict do nothing;
   ```

## Step 5 — Rebuild the app and switch alerts on

1. Rebuild with `google-services.json` in place (see `android-app/README.md`) and install the new APK on the staff phone.
2. In the app, scroll to the footer → **Staff sign-in** → sign in → allow notifications.
3. Send a test enquiry from another phone or the website. The staff phone should show **New enquiry** within seconds. Delete the test row from the `enquiries` table afterwards.

To stop alerts on a phone: **Staff sign-in → Turn off alerts on this phone**. To remove
someone completely, delete their row from `site_admins` and their user under Authentication.
If a phone with alerts on is lost, change `STAFF_TOPIC` to a new value (staff then sign in again).
