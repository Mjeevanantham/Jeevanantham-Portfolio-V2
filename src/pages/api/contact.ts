import type { APIRoute } from 'astro';
import { z } from 'zod';
import { getSupabase } from '../../services/api/supabase';
import { sendContactEmails } from '../../services/api/resend';
import { checkRateLimit } from '../../services/api/rateLimit';

const ContactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(200),
  email: z.string().email('Invalid email'),
  message: z.string().min(1, 'Message is required').max(5000),
});

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  };

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { ...headers, 'Access-Control-Allow-Methods': 'POST, OPTIONS' } });
  }

  const limit = checkRateLimit(request);
  if (!limit.ok) {
    return new Response(
      JSON.stringify({ error: 'Too many requests. Try again later.' }),
      { status: 429, headers: { ...headers, 'Retry-After': String(limit.retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400, headers });
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    const msg = parsed.error.flatten().fieldErrors;
    return new Response(JSON.stringify({ error: 'Validation failed', details: msg }), { status: 400, headers });
  }

  const { name, email, message } = parsed.data;

  try {
    const { error: insertError } = await getSupabase().from('contacts').insert({ name, email, message });
    if (insertError) {
      console.error('Supabase insert error:', insertError);
      return new Response(JSON.stringify({ error: 'Failed to save message' }), { status: 500, headers });
    }

    await sendContactEmails({ name, email, message });
  } catch (err) {
    console.error('Contact API error:', err);
    return new Response(JSON.stringify({ error: 'Something went wrong' }), { status: 500, headers });
  }

  return new Response(JSON.stringify({ success: true }), { status: 200, headers });
};
