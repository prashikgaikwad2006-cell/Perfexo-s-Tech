import { ALL_TECHNOLOGIES } from "@/data/index";
import type { CanonicalTechnology } from "./types";

export type { CanonicalTechnology, CatalogLink } from "./types";

function asText(value: unknown): string {
  return typeof value === "string" && value.trim() ? value.trim() : "";
}

function readingMinutes(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

/**
 * Normalises both legacy article shapes into one contract.
 * No data file is rewritten; legacy UI components continue unchanged.
 */
export function toCanonicalTechnology(raw: any): CanonicalTechnology {
  const slug = asText(raw?.slug) || "untitled-technology";
  const domainId = asText(raw?.primaryDomainId) || asText(raw?.domainId) || "general";
  const summary =
    asText(raw?.simpleExplanation) ||
    asText(raw?.overview) ||
    asText(raw?.tagline) ||
    asText(raw?.technicalDefinition) ||
    "Explore this technology on PERFEXO'S TECH.";

  return {
    slug,
    title: asText(raw?.title) || slug,
    domainId,
    domainName:
      asText(raw?.primaryDomainName) ||
      asText(raw?.domainName) ||
      domainId.replace(/-/g, " "),
    era: asText(raw?.era) || "Modern",
    status: asText(raw?.status) || "Established",
    difficulty: asText(raw?.difficulty) || "Intermediate",
    summary,
    imageUrl: asText(raw?.heroImageUrl) || "",
    url: `/technologies/${domainId}/${slug}`,
    relatedSlugs: Array.isArray(raw?.relatedTechnologies)
      ? raw.relatedTechnologies.filter((item: unknown) => typeof item === "string")
      : [],
    hasFullResearch: Boolean(raw?.verification || raw?.workingProcessSteps?.length),
    readingMinutes: readingMinutes(summary),
  };
}

/** Server-first helper. Do not import into client components until Phase 14. */
export function getCanonicalTechnologies(): CanonicalTechnology[] {
  return ALL_TECHNOLOGIES.map((raw: any) => toCanonicalTechnology(raw));
}

export function getCanonicalTechnology(slug: string): CanonicalTechnology | undefined {
  const raw = ALL_TECHNOLOGIES.find((item: any) => item.slug === slug);
  return raw ? toCanonicalTechnology(raw) : undefined;
}

export function getCanonicalByDomain(domainId: string): CanonicalTechnology[] {
  return ALL_TECHNOLOGIES.filter(
    (item: any) =>
      item.domainId === domainId ||
      item.primaryDomainId === domainId ||
      item.secondaryDomainIds?.includes(domainId)
  ).map((raw: any) => toCanonicalTechnology(raw));
}
