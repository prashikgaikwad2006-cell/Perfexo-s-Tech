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
  const reservationResult = await db.rpc("reserve_ai_usage", {
    p_user: userId,
  });
  if (reservationResult.error) {
    throw new Error("Unable to verify ASK PERFEXO quota.");
  }

  const reservation = reservationResult.data as
    | { allowed?: boolean; remaining?: number; usageId?: string }
    | null;
  if (!reservation?.allowed) {
    return {
      answer: "You have reached today's ASK PERFEXO limit. Explore the encyclopedia or try again tomorrow.",
      recommendations,
      mode: "limit",
      remaining: 0,
    };
  }

  try {
    const result = await callAiProvider(messages, buildSystemPrompt(recommendations));
    await db.rpc("finish_ai_usage", {
      p_usage: reservation.usageId,
      p_success: true,
      p_tokens_in: result.tokensIn,
      p_tokens_out: result.tokensOut,
    });

    return {
      answer: result.content,
      recommendations,
      mode: "ai",
      remaining: Number(reservation.remaining ?? 0),
    };
  } catch (error) {
    await db.rpc("finish_ai_usage", {
      p_usage: reservation.usageId,
      p_success: false,
      p_tokens_in: 0,
      p_tokens_out: 0,
    });
    throw error;
  }
}
