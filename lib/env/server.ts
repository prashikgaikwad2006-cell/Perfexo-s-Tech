import "server-only";

/**
 * Server-only environment access. Importing this module from a client
 * component fails the build, which prevents secret leakage into the bundle.
 * Values are read at call time (not import time) so builds work without env.
 */
export interface ServerEnv {
  supabaseUrl: string;
  supabaseAnonKey: string;
  supabaseServiceRoleKey: string;
  aiApiKey?: string;
}

function readRequired(name: string): string {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(
      `Missing required environment variable ${name}. Copy .env.example to .env.local and fill it in.`
    );
  }
  return value.trim();
}

/**
 * URL + anon key are public-safe by design (RLS protects data). They are the
 * only Supabase values the browser and Edge middleware may use.
 */
export function getPublicSupabaseConfig(): { url: string; anonKey: string } {
  return {
    url: readRequired("NEXT_PUBLIC_SUPABASE_URL"),
    anonKey: readRequired("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  };
}

export function hasPublicSupabaseConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  );
}

export function getServerEnv(): ServerEnv {
  const publicConfig = getPublicSupabaseConfig();
  return {
    supabaseUrl: publicConfig.url,
    supabaseAnonKey: publicConfig.anonKey,
    supabaseServiceRoleKey: readRequired("SUPABASE_SERVICE_ROLE_KEY"),
    aiApiKey: process.env.AI_API_KEY?.trim() || undefined,
  };
}

/** Never call this from a client component. */
export function getAiApiKey(): string {
  const key = process.env.AI_API_KEY?.trim();
  if (!key) throw new Error("AI_API_KEY is not configured on the server.");
  return key;
}
