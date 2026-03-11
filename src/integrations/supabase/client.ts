import { createClient } from "@supabase/supabase-js";
import { assertSupabaseEnv, env } from "@/lib/env";

assertSupabaseEnv();

export const supabase = createClient(env.supabaseUrl!, env.supabaseAnonKey!, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
