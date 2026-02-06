import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let _supabase: SupabaseClient | null = null;

/** Server-only Supabase client with service role for inserts (e.g. contacts). Throws when used if env is missing. */
export function getSupabase(): SupabaseClient {
  if (!_supabase) {
    const url = import.meta.env.SUPABASE_URL;
    const serviceRoleKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !serviceRoleKey) throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
    _supabase = createClient(url, serviceRoleKey);
  }
  return _supabase;
}

export interface ContactRow {
  id?: string;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}
