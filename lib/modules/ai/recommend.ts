import { getCanonicalTechnologies } from "@/lib/catalog";

export interface ArticleRecommendation {
  title: string;
  slug: string;
  url: string;
  summary: string;
}

/** Keyword-overlap ranking over real catalog data. No invented content. */
export function recommendArticles(query: string, limit = 3): ArticleRecommendation[] {
  const stopwords = new Set([
    "the", "and", "for", "how", "does", "what", "with", "about", "work", "works",
    "explain", "are", "was", "from", "this", "that", "can", "why", "tell", "give",
  ]);
  const tokens = query
    .toLowerCase()
    .split(/\W+/)
    .filter((token) => token.length >= 2 && !stopwords.has(token))
    .slice(0, 14);

  if (tokens.length === 0) return [];

  const patterns = tokens.map((token) => ({
    token,
    matcher: new RegExp(`\\b${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i"),
  }));

  const scored = getCanonicalTechnologies()
    .map((tech) => {
      const title = tech.title;
      const domain = tech.domainName;
      const summary = tech.summary;
      let score = 0;
      for (const { token, matcher } of patterns) {
        if (matcher.test(title)) score += 6;
        else if (title.toLowerCase().includes(token)) score += 3;
        if (matcher.test(domain)) score += 3;
        if (matcher.test(summary)) score += 1;
      }
      return { tech, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map(({ tech }) => ({
    title: tech.title,
    slug: tech.slug,
    url: tech.url,
    summary: tech.summary,
  }));
}
