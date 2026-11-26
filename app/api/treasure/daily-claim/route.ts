import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth/session";
import { claimDaily } from "@/lib/modules/treasure/server";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/server/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limit = rateLimit(`daily:${clientIp(request)}`, 5, 60_000);
  if (!limit.allowed) return tooManyRequests(limit.retryAfter);

  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }
    return NextResponse.json({ result: await claimDaily(user.id) });
  } catch {
    return NextResponse.json({ error: "Treasure service unavailable." }, { status: 503 });
  }
}
