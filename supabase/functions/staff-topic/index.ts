// staff-topic: tells a signed-in staff member's phone which private alert channel to join.
//
// Called by the Android app's "Staff sign-in" screen with the user's own sign-in token.
// It only answers if that user is listed in public.site_admins (checked with the existing
// cg_is_admin() database function, as that user). No tables are changed.
//
// Secrets (Supabase > Edge Functions > Secrets):
//   STAFF_TOPIC   the private channel name, the same value notify-enquiry uses
// SUPABASE_URL and SUPABASE_ANON_KEY are provided by Supabase automatically.

Deno.serve(async (req) => {
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

  if (req.method !== 'POST') return json({ error: 'Use POST' }, 405);
  const auth = req.headers.get('Authorization') ?? '';
  if (!auth.startsWith('Bearer ')) return json({ error: 'Sign in first' }, 401);

  const url = Deno.env.get('SUPABASE_URL')!;
  const anon = Deno.env.get('SUPABASE_ANON_KEY')!;
  const topic = Deno.env.get('STAFF_TOPIC');
  if (!topic) return json({ error: 'STAFF_TOPIC secret is not set' }, 500);

  // Ask the database, as this user, whether they are an admin.
  const res = await fetch(`${url}/rest/v1/rpc/cg_is_admin`, {
    method: 'POST',
    headers: { apikey: anon, Authorization: auth, 'Content-Type': 'application/json' },
    body: '{}',
  });
  if (res.status === 401) return json({ error: 'Sign in again' }, 401);
  const isAdmin = res.ok && (await res.json()) === true;
  if (!isAdmin) return json({ error: 'Not staff' }, 403);

  return json({ topic });
});
