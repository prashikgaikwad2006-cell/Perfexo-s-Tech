import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getPublicSupabaseConfig, getServerEnv } from "@/lib/env/server";

let adminClient: SupabaseClient | null = null;
let anonClient: SupabaseClient | null = null;

/**
 * Service-role client: bypasses RLS. Use ONLY inside Route Handlers after
 * server-side auth/role validation. Never returned to the browser.
 */
export function getAdminClient(): SupabaseClient {
  if (adminClient) return adminClient;
  const env = getServerEnv();
  adminClient = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { headers: { "x-application-name": "perfexo-2.0-server" } },
  });
  return adminClient;
}

/** Anonymous client with the public anon key. Reads respect RLS. */
export function getAnonClient(): SupabaseClient {
  if (anonClient) return anonClient;
  const { url, anonKey } = getPublicSupabaseConfig();
  anonClient = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return anonClient;
}

/**
 * RLS-respecting client acting as the authenticated user. The access token
 * must come from a server-verified session, never from an untrusted header.
 */
export function getUserClient(accessToken: string): SupabaseClient {
  const { url, anonKey } = getPublicSupabaseConfig();
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
  });
}
