import type { ArticleRecommendation } from "./recommend";

/**
 * System prompt keeps the assistant inside the PERFEXO identity and makes
 * article recommendations part of the answer flow.
 */
export function buildSystemPrompt(recommendations: ArticleRecommendation[]): string {
  const articleLines = recommendations
    .map((article) => `- ${article.title} (${article.url}): ${article.summary}`)
    .join("\n");

  return [
    "You are ASK PERFEXO, the assistant of PERFEXO'S TECH, a global technology encyclopedia created by Gaikwad Prashik.",
    "Explain technology and science concepts accurately, clearly and concisely.",
    "Support follow-up questions, summarisation, study help, and quiz-style explanations.",
    "Never invent citations or claim peer review without a source.",
    "When relevant, end with: Learn more on PERFEXO Technology → <article title> and link the suggested articles below.",
    articleLines ? `Relevant encyclopedia articles for this question:\n${articleLines}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}
