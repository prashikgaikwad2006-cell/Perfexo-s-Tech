import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth/session";
import { recordGameSession } from "@/lib/modules/arcade/server";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/server/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limit = rateLimit(`game:${clientIp(request)}`, 30, 60_000);
  if (!limit.allowed) return tooManyRequests(limit.retryAfter);

  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const slug = typeof body?.slug === "string" ? body.slug : "";
    const score = Number(body?.score);
    const xp = Number(body?.xp);

    if (!slug || !Number.isFinite(score) || !Number.isFinite(xp)) {
      return NextResponse.json({ error: "Invalid game session." }, { status: 400 });
    }

    const result = await recordGameSession(user.id, slug, score, xp);
    if (!result) {
      return NextResponse.json({ error: "Game not available." }, { status: 404 });
    }

    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: "Arcade service unavailable." }, { status: 503 });
  }
}
