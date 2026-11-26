import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth/session";
import { validateAvatarUrl, validateUsername } from "@/lib/auth/validation";
import { getAdminClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const { data, error } = await getAdminClient()
      .from("profiles")
      .select(
        "id, username, avatar_url, xp, coins, streak_days, articles_read, quizzes_completed, games_played, created_at"
      )
      .eq("id", user.id)
      .maybeSingle();

    if (error || !data) {
      return NextResponse.json({ error: "Profile not found." }, { status: 404 });
    }

    return NextResponse.json({ profile: data });
  } catch {
    return NextResponse.json({ error: "Profile service unavailable." }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const updates: Record<string, string | null> = {};

    if (body?.username !== undefined) {
      const username = validateUsername(body.username);
      if (!username) {
        return NextResponse.json({ error: "Invalid username." }, { status: 400 });
      }
      updates.username = username;
    }

    if (body?.avatarUrl !== undefined) {
      const avatarUrl = validateAvatarUrl(body.avatarUrl);
      if (avatarUrl === undefined) {
        return NextResponse.json({ error: "Invalid avatar URL." }, { status: 400 });
      }
      updates.avatar_url = avatarUrl;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No valid fields to update." }, { status: 400 });
    }

    const { data, error } = await getAdminClient()
      .from("profiles")
      .update(updates)
      .eq("id", user.id)
      .select("id, username, avatar_url, xp, coins, streak_days")
      .single();

    if (error) {
      const message = String(error.message || "").toLowerCase();
      if (message.includes("duplicate") || message.includes("unique")) {
        return NextResponse.json({ error: "That username is taken." }, { status: 409 });
      }
      return NextResponse.json({ error: "Update failed." }, { status: 400 });
    }

    return NextResponse.json({ profile: data });
  } catch {
    return NextResponse.json({ error: "Profile service unavailable." }, { status: 503 });
  }
}
