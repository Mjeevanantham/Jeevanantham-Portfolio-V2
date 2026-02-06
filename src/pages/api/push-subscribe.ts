import type { APIRoute } from 'astro';
import { z } from 'zod';
import { getSupabase } from '../../services/api/supabase';

const SubscribeSchema = z.object({
  endpoint: z.string().url(),
  keys: z.object({
    p256dh: z.string(),
    auth: z.string(),
  }),
  user_agent: z.string().optional(),
});

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const headers: HeadersInit = { 'Content-Type': 'application/json' };

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400, headers });
  }

  const parsed = SubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: 'Validation failed' }), { status: 400, headers });
  }

  const { endpoint, keys, user_agent } = parsed.data;

  try {
    const { error } = await getSupabase()
      .from('push_subscriptions')
      .upsert(
        { endpoint, keys_p256dh: keys.p256dh, keys_auth: keys.auth, user_agent: user_agent ?? null },
        { onConflict: 'endpoint' }
      );
    if (error) {
      console.error('Push subscribe error:', error);
      return new Response(JSON.stringify({ error: 'Failed to save subscription' }), { status: 500, headers });
    }
    return new Response(JSON.stringify({ success: true }), { status: 200, headers });
  } catch (err) {
    console.error('Push subscribe error:', err);
    return new Response(JSON.stringify({ error: 'Something went wrong' }), { status: 500, headers });
  }
};
