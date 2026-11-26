import "server-only";
import { getAiApiKey } from "@/lib/env/server";

export interface ProviderMessage {
  role: "user" | "assistant";
  content: string;
}

/** OpenAI-compatible chat completions via server-side fetch. No SDK needed. */
export async function callAiProvider(
  messages: ProviderMessage[],
  systemPrompt: string
): Promise<{ content: string; tokensIn: number; tokensOut: number }> {
  const apiKey = getAiApiKey();
  const baseUrl = (process.env.AI_BASE_URL?.trim() || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.AI_MODEL?.trim() || "gpt-4o-mini";

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      max_tokens: 800,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
    }),
    cache: "no-store",
  });

  if (!response.ok) throw new Error("AI provider request failed");

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string") throw new Error("AI provider returned no content");

  return {
    content,
    tokensIn: Number(data?.usage?.prompt_tokens ?? 0),
    tokensOut: Number(data?.usage?.completion_tokens ?? 0),
  };
}
