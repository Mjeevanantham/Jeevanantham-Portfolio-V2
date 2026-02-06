import { createClient } from '@supabase/supabase-js';
import type { AstroCookies } from 'astro';

const url = import.meta.env.SUPABASE_URL;
const anonKey = import.meta.env.SUPABASE_ANON_KEY;

export async function getAdminSession(cookies: AstroCookies): Promise<{ user: { id: string }; accessToken: string } | null> {
  if (!url || !anonKey) return null;
  const accessToken = cookies.get('sb-access-token')?.value;
  if (!accessToken) return null;
  const supabase = createClient(url, anonKey);
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) return null;
  return { user, accessToken };
}
