import { TECHNOLOGY_DOMAINS, TechnologyDomain } from "./domains";
import { TECHNOLOGIES_DATA, TechnologyArticle } from "./technologies";
import { ADDITIONAL_TECHNOLOGIES } from "./additionalTechnologies";
import { SPORTS_TECHNOLOGIES_RESEARCH } from "./sportsTechnologies";
import { INDUSTRIAL_ENGINEERING_TECHNOLOGIES } from "./industrialAndEngineeringTech";
import { ADVANCED_SCIENCE_FRONTIER_TECHNOLOGIES } from "./advancedScienceAndFrontierTech";
import { SPECIALIZED_DOMAINS_TECHNOLOGIES } from "./specializedDomainsTech";
import { INFRASTRUCTURE_DEFENSE_TECHNOLOGIES } from "./infrastructureAndDefenseTech";
import { MASTER_TAXONOMY, MasterDomain } from "./masterTaxonomy";

export * from "./domains";
export * from "./types";
export { TECHNOLOGIES_DATA };
export type { TechnologyArticle };
export * from "./masterTaxonomy";
export * from "./sportsTechnologies";
export * from "./industrialAndEngineeringTech";
export * from "./advancedScienceAndFrontierTech";
export * from "./specializedDomainsTech";
export * from "./infrastructureAndDefenseTech";
export * from "./catalogTracker";

export const ALL_TECHNOLOGIES: any[] = [
  ...TECHNOLOGIES_DATA,
  ...ADDITIONAL_TECHNOLOGIES,
  ...SPORTS_TECHNOLOGIES_RESEARCH,
  ...INDUSTRIAL_ENGINEERING_TECHNOLOGIES,
  ...ADVANCED_SCIENCE_FRONTIER_TECHNOLOGIES,
  ...SPECIALIZED_DOMAINS_TECHNOLOGIES,
  ...INFRASTRUCTURE_DEFENSE_TECHNOLOGIES,
];

export function getTechnologyBySlug(slug: string): any | undefined {
  return ALL_TECHNOLOGIES.find((t) => t.slug === slug);
}

export function getDomainById(id: string): TechnologyDomain | undefined {
  return TECHNOLOGY_DOMAINS.find((d) => d.id === id);
}

export function getMasterDomainById(id: string): MasterDomain | undefined {
  return MASTER_TAXONOMY.find((d) => d.id === id);
}

export function getTechnologiesByDomain(domainId: string): any[] {
  return ALL_TECHNOLOGIES.filter(
    (t) =>
      t.domainId === domainId ||
      t.primaryDomainId === domainId ||
      t.secondaryDomainIds?.includes(domainId)
  );
}

export function getFeaturedTechnologies(): any[] {
  return ALL_TECHNOLOGIES.slice(0, 6);
}

export function getSportsTechnologies(): any[] {
  return ALL_TECHNOLOGIES.filter(
    (t) =>
      t.domainId === "sports-technologies" ||
      t.primaryDomainId === "sports-technologies" ||
      t.secondaryDomainIds?.includes("sports-technologies")
  );
}

export function getHistoricalTechnologies(): any[] {
  return ALL_TECHNOLOGIES.filter(
    (t) => t.era === "Ancient" || t.era === "Medieval" || t.era === "Industrial"
  );
}

export function getEmergingTechnologies(): any[] {
  return ALL_TECHNOLOGIES.filter(
    (t) =>
      t.era === "Digital" ||
      t.era === "Emerging" ||
      t.era === "Future" ||
      t.status === "Emerging" ||
      t.status === "Experimental"
  );
}
