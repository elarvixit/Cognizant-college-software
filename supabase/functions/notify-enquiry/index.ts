// notify-enquiry: sends a "New enquiry" alert to every staff phone that has signed in
// to the Cognizant app.
//
// Triggered by a Supabase Database Webhook on INSERT into public.enquiries (set up in the
// dashboard; see supabase/NOTIFICATIONS.md). It only reads the new row from the webhook
// message; it does not read or change anything in the database.
//
// Secrets (Supabase > Edge Functions > Secrets):
//   WEBHOOK_SECRET         random text; the webhook sends it in the x-webhook-secret header
//   STAFF_TOPIC            the private channel name, the same value staff-topic returns
//   FCM_SERVICE_ACCOUNT    the whole Firebase service-account JSON file, pasted as one value

type Enquiry = {
  student_name?: string; parent_name?: string | null; phone?: string;
  program_slug?: string | null; class_year?: string | null; message?: string | null; source_page?: string | null;
};

const PROGRAMS: Record<string, string> = { 'meta-morph': 'M² Meta Morph', 'pyrric-victors': 'PV Pyrric Victors', 'eagle-eye': 'E² Eagle Eye' };

const b64url = (data: ArrayBuffer | string) => {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : new Uint8Array(data);
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

/** Short-lived Google access token for Firebase Cloud Messaging, from the service account. */
async function googleToken(sa: { client_email: string; private_key: string }) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64url(JSON.stringify({
    iss: sa.client_email, scope: 'https://www.googleapis.com/auth/firebase.messaging',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  }));
  const pem = sa.private_key.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${head}.${claim}`));
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claim}.${b64url(sig)}` }),
  });
  if (!res.ok) throw new Error(`Google token: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token as string;
}

Deno.serve(async (req) => {
  const reply = (msg: string, status = 200) => new Response(JSON.stringify({ msg }), { status, headers: { 'Content-Type': 'application/json' } });

  if (req.headers.get('x-webhook-secret') !== Deno.env.get('WEBHOOK_SECRET')) return reply('forbidden', 403);
  const event = await req.json().catch(() => null);
  if (!event || event.type !== 'INSERT' || event.table !== 'enquiries') return reply('ignored');

  const e: Enquiry = event.record ?? {};
  const program = e.program_slug ? (PROGRAMS[e.program_slug] ?? e.program_slug) : null;
  const title = `New enquiry: ${e.student_name ?? 'a student'}`;
  const lines = [
    [e.parent_name ? `Parent: ${e.parent_name}` : null, e.phone ? `Phone: ${e.phone}` : null].filter(Boolean).join(' · '),
    [program, e.class_year].filter(Boolean).join(' · '),
    e.message ? `“${e.message.slice(0, 140)}”` : null,
  ].filter((l) => l);
  const body = lines.join('\n') || 'Open the enquiries table for details.';

  const sa = JSON.parse(Deno.env.get('FCM_SERVICE_ACCOUNT') ?? '{}');
  if (!sa.client_email) return reply('FCM_SERVICE_ACCOUNT secret is not set', 500);
  const token = await googleToken(sa);

  // Data-only message, so the app shows its own notification (with a "Call" button) even when closed.
  const res = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: {
        topic: Deno.env.get('STAFF_TOPIC'),
        data: { type: 'enquiry', title, body, phone: e.phone ?? '' },
        android: { priority: 'high', ttl: '86400s' },
      },
    }),
  });
  if (!res.ok) return reply(`FCM: ${res.status} ${await res.text()}`, 502);
  return reply('sent');
});
