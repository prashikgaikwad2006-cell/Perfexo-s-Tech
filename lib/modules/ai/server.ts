import "server-only";
import { hasPublicSupabaseConfig } from "@/lib/env/server";
import { getAdminClient } from "@/lib/supabase/server";
import { buildSystemPrompt } from "./prompt";
import { callAiProvider, type ProviderMessage } from "./provider";
import { recommendArticles, type ArticleRecommendation } from "./recommend";

export type { ProviderMessage } from "./provider";

export interface AskResult {
  answer: string;
  recommendations: ArticleRecommendation[];
  mode: "ai" | "catalog" | "limit";
  remaining?: number;
}

function catalogAnswer(query: string, recommendations: ArticleRecommendation[]): string {
  if (recommendations.length === 0) {
    return "I could not find a matching article in the PERFEXO encyclopedia. Try a technology name, domain, or concept, or browse the Technologies hub.";
  }

  const lines = recommendations
    .map((article) => `- ${article.title}: ${article.summary}`)
    .join("\n");

  return `Here is what PERFEXO'S TECH currently catalogs about "${query}":\n\n${lines}\n\nOpen a linked article below for the full 18-section research record.`;
}

export async function askPerfexo(
  userId: string | null,
  messages: ProviderMessage[]
): Promise<AskResult> {
  const lastUserMessage = [...messages].reverse().find((message) => message.role === "user")?.content ?? "";
  const recommendations = recommendArticles(lastUserMessage, 3);

  // Graceful catalog mode: no key, no external call, no fabricated answer.
  if (!process.env.AI_API_KEY?.trim() || !hasPublicSupabaseConfig()) {
    return {
      answer: catalogAnswer(lastUserMessage, recommendations),
      recommendations,
      mode: "catalog",
    };
  }

  if (!userId) throw new Error("Sign in to use ASK PERFEXO.");

  const db = getAdminClient();
  const today = new Date().toISOString().slice(0, 10);
  const [usageResult, entitlementResult] = await Promise.all([
    db
      .from("ai_usage")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId)
      .gte("created_at", `${today}T00:00:00Z`),
    db.from("entitlements").select("ai_daily_limit").eq("user_id", userId).maybeSingle(),
  ]);

  const used = Number(usageResult.count ?? 0);
  const limit = Number(entitlementResult.data?.ai_daily_limit ?? 20);

  if (used >= limit) {
    return {
      answer: "You have reached today's ASK PERFEXO limit. Explore the encyclopedia or try again tomorrow.",
      recommendations,
      mode: "limit",
      remaining: 0,
    };
  }

  try {
    const result = await callAiProvider(messages, buildSystemPrompt(recommendations));
    await db.from("ai_usage").insert({
      user_id: userId,
      feature: "ask-perfexo",
      tokens_in: result.tokensIn,
      tokens_out: result.tokensOut,
      success: true,
    });

    return {
      answer: result.content,
      recommendations,
      mode: "ai",
      remaining: Math.max(0, limit - used - 1),
    };
  } catch (error) {
    await db.from("ai_usage").insert({
      user_id: userId,
      feature: "ask-perfexo",
      tokens_in: 0,
      tokens_out: 0,
      success: false,
    });
    throw error;
  }
}
