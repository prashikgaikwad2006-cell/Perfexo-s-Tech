import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth/session";
import { submitQuizAttempt } from "@/lib/modules/quiz/server";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/server/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limit = rateLimit(`quiz:${clientIp(request)}`, 20, 60_000);
  if (!limit.allowed) return tooManyRequests(limit.retryAfter);

  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const slug = typeof body?.slug === "string" ? body.slug : "";
    const answers = body?.answers;

    if (
      !slug ||
      slug.length > 120 ||
      !answers ||
      typeof answers !== "object" ||
      Array.isArray(answers)
    ) {
      return NextResponse.json({ error: "Invalid quiz submission." }, { status: 400 });
    }

    const sanitized: Record<string, string> = {};
    for (const [key, value] of Object.entries(answers)) {
      if (typeof value === "string" && key.length <= 80 && value.length <= 80) {
        sanitized[key] = value;
      }
    }

    const result = await submitQuizAttempt(user.id, slug, sanitized);
    if (!result) {
      return NextResponse.json({ error: "Quiz not found." }, { status: 404 });
    }

    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: "Quiz service unavailable." }, { status: 503 });
  }
}
