import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth/session";
import { getDailyChallenge, submitChallengeAnswer } from "@/lib/modules/quiz/server";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/server/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const challenge = await getDailyChallenge();
    return NextResponse.json({ challenge });
  } catch {
    return NextResponse.json(
      { error: "Challenge service unavailable." },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  const limit = rateLimit(`challenge:${clientIp(request)}`, 10, 60_000);
  if (!limit.allowed) return tooManyRequests(limit.retryAfter);

  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const slug = typeof body?.slug === "string" ? body.slug : "";
    const answerId = typeof body?.answerId === "string" ? body.answerId : "";

    if (!slug || slug.length > 120 || !answerId || answerId.length > 80) {
      return NextResponse.json({ error: "Invalid challenge submission." }, { status: 400 });
    }

    const result = await submitChallengeAnswer(user.id, slug, answerId);
    if (!result) {
      return NextResponse.json({ error: "Challenge not found." }, { status: 404 });
    }

    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: "Challenge service unavailable." }, { status: 503 });
  }
}
