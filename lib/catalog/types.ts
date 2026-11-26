/**
 * Canonical, typed view over the two legacy article shapes:
 *   - TechnologyArticle        (data/technologies.ts, used by current UI)
 *   - MasterTechnologyArticle  (data/types.ts, 18-part research schema)
 *
 * This file does not modify either shape. It gives new 2.0 modules one
 * stable contract to depend on.
 */
export interface CanonicalTechnology {
  slug: string;
  title: string;
  domainId: string;
  domainName: string;
  era: string;
  status: string;
  difficulty: string;
  summary: string;
  imageUrl: string;
  url: string;
  relatedSlugs: string[];
  hasFullResearch: boolean;
  readingMinutes: number;
}

/** Fields new modules may attach later without touching article files. */
export interface CatalogLink {
  technologySlug: string;
  quizSlug?: string;
  challengeId?: string;
  labProjectSlug?: string;
}
