import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { User } from "@supabase/supabase-js";
import { getPublicSupabaseConfig } from "@/lib/env/server";

/** Server-only Supabase client bound to the request's httpOnly cookies. */
export async function createServerAuthClient() {
  const cookieStore = await cookies();
  const { url, anonKey } = getPublicSupabaseConfig();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Read-only cookie store (Server Component): middleware refreshes it.
        }
      },
    },
  });
}

/** Verifies the session on the server. Never trust a client-supplied user id. */
export async function getServerUser(): Promise<User | null> {
  const supabase = await createServerAuthClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error) return null;
  return user ?? null;
}

/** Admin is a server-side claim set by the project owner, never by the UI. */
export function isAdmin(user: User | null): boolean {
  return user?.app_metadata?.role === "admin";
}
