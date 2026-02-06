import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';

export const prerender = false;

export const POST: APIRoute = async ({ request, redirect, cookies }) => {
  const url = import.meta.env.SUPABASE_URL;
  const anonKey = import.meta.env.SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return new Response('Auth not configured', { status: 503 });
  }
  const formData = await request.formData();
  const email = formData.get('email')?.toString();
  const password = formData.get('password')?.toString();
  if (!email || !password) {
    return redirect('/admin/login?error=missing');
  }
  const supabase = createClient(url, anonKey);
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return redirect('/admin/login?error=invalid');
  }
  const session = data.session;
  if (!session) return redirect('/admin/login?error=invalid');
  cookies.set('sb-access-token', session.access_token, { path: '/', httpOnly: true, secure: import.meta.env.PROD, sameSite: 'lax', maxAge: 60 * 60 * 24 * 7 });
  cookies.set('sb-refresh-token', session.refresh_token ?? '', { path: '/', httpOnly: true, secure: import.meta.env.PROD, sameSite: 'lax', maxAge: 60 * 60 * 24 * 7 });
  return redirect('/admin');
};
