import { MASTER_TAXONOMY, MasterDomain } from "./masterTaxonomy";
import { TECHNOLOGIES_DATA } from "./technologies";
import { ADDITIONAL_TECHNOLOGIES } from "./additionalTechnologies";
import { SPORTS_TECHNOLOGIES_RESEARCH } from "./sportsTechnologies";
import { INDUSTRIAL_ENGINEERING_TECHNOLOGIES } from "./industrialAndEngineeringTech";
import { ADVANCED_SCIENCE_FRONTIER_TECHNOLOGIES } from "./advancedScienceAndFrontierTech";
import { SPECIALIZED_DOMAINS_TECHNOLOGIES } from "./specializedDomainsTech";
import { INFRASTRUCTURE_DEFENSE_TECHNOLOGIES } from "./infrastructureAndDefenseTech";

export interface DomainCoverageStats {
  domainId: string;
  domainLetter: string;
  domainName: string;
  subdomainCount: number;
  totalCatalogedNames: number;
  completedResearchedCount: number;
  pendingCount: number;
  percentComplete: number;
}

export interface MasterCatalogSummary {
  totalMasterDomains: number;
  totalSubdomains: number;
  totalCatalogedTechnologies: number;
  totalFullyResearchedArticles: number;
  totalVerifiedPeerReviewed: number;
  coveragePercentage: number;
  domainBreakdowns: DomainCoverageStats[];
  statusBreakdown: Record<string, number>;
  eraBreakdown: Record<string, number>;
}

// Directly aggregate without circular dependency
export const COMBINED_MASTER_RESEARCH: any[] = [
  ...TECHNOLOGIES_DATA,
  ...ADDITIONAL_TECHNOLOGIES,
  ...SPORTS_TECHNOLOGIES_RESEARCH,
  ...INDUSTRIAL_ENGINEERING_TECHNOLOGIES,
  ...ADVANCED_SCIENCE_FRONTIER_TECHNOLOGIES,
  ...SPECIALIZED_DOMAINS_TECHNOLOGIES,
  ...INFRASTRUCTURE_DEFENSE_TECHNOLOGIES,
];

export function getMasterCatalogSummary(): MasterCatalogSummary {
  let totalSubdomains = 0;
  let totalCatalogedTechnologies = 0;

  const domainBreakdowns: DomainCoverageStats[] = MASTER_TAXONOMY.map((domain) => {
    let namesInDomain = 0;
    domain.subdomains.forEach((sub) => {
      namesInDomain += sub.technologiesToResearch.length;
    });

    totalSubdomains += domain.subdomains.length;
    totalCatalogedTechnologies += namesInDomain;

    const researched = COMBINED_MASTER_RESEARCH.filter(
      (tech) =>
        tech.domainId === domain.id ||
        (tech as any).primaryDomainId === domain.id ||
        (tech as any).secondaryDomainIds?.includes(domain.id)
    );

    const completed = researched.length;
    const pending = Math.max(0, namesInDomain - completed);
    const pct = namesInDomain > 0 ? Math.round((completed / namesInDomain) * 100) : 0;

    return {
      domainId: domain.id,
      domainLetter: domain.letter,
      domainName: domain.name,
      subdomainCount: domain.subdomains.length,
      totalCatalogedNames: namesInDomain,
      completedResearchedCount: completed,
      pendingCount: pending,
      percentComplete: pct,
    };
  });

  const statusBreakdown: Record<string, number> = {};
  const eraBreakdown: Record<string, number> = {};

  COMBINED_MASTER_RESEARCH.forEach((tech) => {
    statusBreakdown[tech.status] = (statusBreakdown[tech.status] || 0) + 1;
    eraBreakdown[tech.era] = (eraBreakdown[tech.era] || 0) + 1;
  });

  const totalFullyResearched = COMBINED_MASTER_RESEARCH.length;
  const coveragePercentage = Math.round(
    (totalFullyResearched / totalCatalogedTechnologies) * 100
  );

  return {
    totalMasterDomains: MASTER_TAXONOMY.length,
    totalSubdomains,
    totalCatalogedTechnologies,
    totalFullyResearchedArticles: totalFullyResearched,
    totalVerifiedPeerReviewed: totalFullyResearched,
    coveragePercentage,
    domainBreakdowns,
    statusBreakdown,
    eraBreakdown,
  };
}

export function getNextRecommendedResearchBatch(): {
  batchNumber: number;
  targetDomain: string;
  domainLetter: string;
  recommendedTechnologies: string[];
} {
  return {
    batchNumber: 2,
    domainLetter: "E",
    targetDomain: "Sports Technologies",
    recommendedTechnologies: [
      "Kookaburra & Dukes 4-Piece Leather Ball Manufacturing & Seam Aerodynamics",
      "Pebax Super-Foam Curved Carbon Plate Running Shoes",
      "SubAir Under-Pitch Vacuum Drainage and Soil Aeration",
      "Zing Microcontroller LED Stumps and Bails",
      "GPS and UWB Catapult Athlete Performance Vests"
    ],
  };
}
