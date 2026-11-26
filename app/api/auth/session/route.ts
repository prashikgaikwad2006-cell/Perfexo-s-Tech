import { NextResponse } from "next/server";
import { hasPublicSupabaseConfig } from "@/lib/env/server";
import { getServerUser } from "@/lib/auth/session";
import { getAnonClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!hasPublicSupabaseConfig()) {
    return NextResponse.json({ configured: false, authenticated: false });
  }

  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ configured: true, authenticated: false });
    }

    const { data: profile } = await getAnonClient()
      .from("public_profiles")
      .select("id, username, avatar_url, xp, level, streak_days, created_at")
      .eq("id", user.id)
      .maybeSingle();

    return NextResponse.json({
      configured: true,
      authenticated: true,
      user: {
        id: user.id,
        email: user.email ?? null,
        username: profile?.username ?? null,
        avatarUrl: profile?.avatar_url ?? null,
        xp: profile?.xp ?? 0,
        level: profile?.level ?? 1,
        streakDays: profile?.streak_days ?? 0,
      },
    });
  } catch {
    return NextResponse.json({ configured: true, authenticated: false });
  }
}
