import { NextResponse } from "next/server";
import { createServerAuthClient } from "@/lib/auth/session";
import { validateEmail, validatePassword } from "@/lib/auth/validation";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  const limit = rateLimit(`login:${clientIp(request)}`, 10, 60_000);
  if (!limit.allowed) return tooManyRequests(limit.retryAfter);

  const body = await request.json().catch(() => null);
  const email = validateEmail(body?.email);
  const password = validatePassword(body?.password);

  if (!email || !password) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 400 });
  }

  try {
    const supabase = await createServerAuthClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Authentication is not configured." }, { status: 503 });
  }
}
