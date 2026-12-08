import { NextResponse } from "next/server";
import { createServerAuthClient } from "@/lib/auth/session";
import { validateEmail, validatePassword, validateUsername } from "@/lib/auth/validation";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/server/rate-limit";
import { getAdminClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const limit = rateLimit(`signup:${clientIp(request)}`, 5, 60_000);
  if (!limit.allowed) return tooManyRequests(limit.retryAfter);

  const body = await request.json().catch(() => null);
  const email = validateEmail(body?.email);
  const password = validatePassword(body?.password);
  const username = validateUsername(body?.username);

  if (!email || !password) {
    return NextResponse.json(
      { error: "Enter a valid email and a password of at least 8 characters." },
      { status: 400 }
    );
  }
  if (body?.username !== undefined && body?.username !== "" && !username) {
    return NextResponse.json(
      { error: "Username must be 3–30 letters, numbers or underscores." },
      { status: 400 }
    );
  }

  try {
    const supabase = await createServerAuthClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: username ? { username } : undefined },
    });

    if (error) {
      return NextResponse.json({ error: "Unable to create account." }, { status: 400 });
    }

    let usernameWarning = false;
    if (username && data.user) {
      const { error: updateError } = await getAdminClient()
        .from("profiles")
        .update({ username })
        .eq("id", data.user.id);
      usernameWarning = Boolean(updateError);
    }

    return NextResponse.json({
      ok: true,
      requiresConfirmation: !data.session,
      usernameWarning,
    });
  } catch {
    return NextResponse.json({ error: "Authentication is not configured." }, { status: 503 });
  }
}
