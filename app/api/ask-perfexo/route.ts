import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth/session";
import { askPerfexo, type ProviderMessage } from "@/lib/modules/ai/server";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/server/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limit = rateLimit(`ai:${clientIp(request)}`, 20, 60_000);
  if (!limit.allowed) return tooManyRequests(limit.retryAfter);

  const body = await request.json().catch(() => null);
  const rawMessages = body?.messages;

  if (!Array.isArray(rawMessages) || rawMessages.length === 0 || rawMessages.length > 20) {
    return NextResponse.json({ error: "Invalid conversation." }, { status: 400 });
  }

  const messages: ProviderMessage[] = [];
  for (const item of rawMessages) {
    if (
      !item ||
      (item.role !== "user" && item.role !== "assistant") ||
      typeof item.content !== "string" ||
      item.content.length === 0 ||
      item.content.length > 4000
    ) {
      return NextResponse.json({ error: "Invalid message." }, { status: 400 });
    }
    messages.push({ role: item.role, content: item.content.trim() });
  }

  try {
    let user = null;
    try {
      user = await getServerUser();
    } catch {
      user = null;
    }

    const result = await askPerfexo(user?.id ?? null, messages);
    return NextResponse.json({ result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Assistant unavailable.";
    const status = message.startsWith("Sign in") ? 401 : 503;
    return NextResponse.json({ error: message }, { status });
  }
}
