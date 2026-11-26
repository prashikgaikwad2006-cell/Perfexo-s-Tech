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
      `Missing required server environment variable ${name}. Copy .env.example to .env.local and fill it in.`
    );
  }
  return value.trim();
}

export function getServerEnv(): ServerEnv {
  return {
    supabaseUrl: readRequired("SUPABASE_URL"),
    supabaseAnonKey: readRequired("SUPABASE_ANON_KEY"),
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
