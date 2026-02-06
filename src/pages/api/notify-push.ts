import type { APIRoute } from 'astro';
/**
 * Notify subscribers when a new blog post is published.
 * Requires: FCM Admin SDK (or web-push library), VAPID keys, and push_subscriptions table.
 * Call this endpoint manually or from a webhook after publishing a post.
 * Set NOTIFY_PUSH_SECRET in env and pass it in the request to prevent unauthorized calls.
 */
export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const secret = request.headers.get('x-notify-secret') || new URL(request.url).searchParams.get('secret');
  const expected = import.meta.env.NOTIFY_PUSH_SECRET;
  if (expected && secret !== expected) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }
  const body = (await request.json().catch(() => ({}))) as { title?: string; url?: string };
  const title = body.title ?? 'New blog post';
  const url = body.url ?? '/blog';
  // TODO: Fetch push_subscriptions from Supabase and send via FCM Admin SDK or web-push.
  // See README for setup: Firebase project, VAPID keys, push_subscriptions table with endpoint, keys_p256dh, keys_auth.
  return new Response(
    JSON.stringify({ message: 'Notify not implemented. Add FCM Admin SDK and send to push_subscriptions.', title, url }),
    { status: 501, headers: { 'Content-Type': 'application/json' } }
  );
};
