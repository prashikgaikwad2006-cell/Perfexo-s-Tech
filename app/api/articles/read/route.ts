import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth/session";
import { getCanonicalTechnology } from "@/lib/catalog";
import { evaluateUserAchievements } from "@/lib/modules/achievements/server";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/server/rate-limit";
import { getAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limit = rateLimit(`read:${clientIp(request)}`, 30, 60_000);
  if (!limit.allowed) return tooManyRequests(limit.retryAfter);

  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const slug = typeof body?.slug === "string" ? body.slug : "";
    const tech = slug ? getCanonicalTechnology(slug) : undefined;
    if (!tech) {
      return NextResponse.json({ error: "Unknown article." }, { status: 400 });
    }

    const { error } = await getAdminClient().rpc("record_article_read", {
      p_user: user.id,
      p_slug: tech.slug,
      p_domain: tech.domainId,
    });
    if (error) throw new Error(error.message);

    const newlyUnlocked = await evaluateUserAchievements(user.id);
    return NextResponse.json({ ok: true, newlyUnlocked });
  } catch {
    return NextResponse.json({ error: "Reading service unavailable." }, { status: 503 });
  }
}
