export type ResearchStatus =
  | "Historical"
  | "Obsolete"
  | "Established"
  | "Commercial"
  | "Developing"
  | "Prototype"
  | "Experimental"
  | "Research Stage"
  | "Conceptual"
  | "Speculative";

export type TechEra =
  | "Ancient"
  | "Traditional"
  | "Industrial"
  | "Modern"
  | "Digital"
  | "Emerging"
  | "Future";

export type DifficultyLevel = "Foundational" | "Intermediate" | "Advanced";

export interface TechComponent {
  name: string;
  function: string;
  material: string;
}

export interface WorkingStep {
  step: number;
  title: string;
  description: string;
}

export interface ScientificPrinciple {
  principle: string;
  explanation: string;
}

export interface AcademicReference {
  title: string;
  authors: string;
  publisherOrJournal: string;
  year: number;
  doiOrUrl?: string;
}

export interface LearningLevel {
  level: string;
  topics: string[];
  recommendedResources: string[];
}

export interface TimelineMilestone {
  yearOrEra: string;
  milestone: string;
}

export interface IndustryApplication {
  industry: string;
  useCase: string;
}

export interface RealWorldExample {
  name: string;
  description: string;
}

export interface TechClassification {
  type: string;
  description: string;
}

export interface ResearchVerification {
  lastVerifiedDate: string;
  verifiedSources: string[];
  confidenceLevel: "High (Peer-Reviewed / Institutional)" | "Medium (Industrial / Verified Documentation)" | "Provisional (Active Research)";
  uncertainOrDisputedDetails?: string;
}

/**
 * Master 18-part Research Template for PERFEXO'S TECH
 */
export interface MasterTechnologyArticle {
  // 1. Basic Identity
  slug: string;
  title: string;
  alternativeNames: string[];
  technicalName: string;
  primaryDomainId: string;
  primaryDomainName: string;
  secondaryDomainIds: string[];
  secondaryDomainNames: string[];
  subcategory: string;
  relatedTechnologies: string[];
  inventionPeriod: string;
  inventorOrOrganization: string;
  countryOrOrigin: string;

  // Metadata
  era: TechEra;
  status: ResearchStatus;
  trlLevel: number; // 1 to 9 (NASA / DoD Technology Readiness Level)
  difficulty: DifficultyLevel;
  tagline: string;
  heroImageUrl: string;
  quickStats: { label: string; value: string }[];

  // 2. Definition
  simpleExplanation: string;
  technicalDefinition: string;

  // 3. Purpose and Need
  whyInvented: string;
  problemSolved: string;
  needFulfilled: string;
  priorState: string;
  postInventionImpact: string;
  purposeAndObjectives: string[];

  // 4. Scientific Principles
  scientificPrinciples: ScientificPrinciple[];
  engineeringPrinciples: ScientificPrinciple[];

  // 5. Working Mechanism
  howItWorks: string;
  workingProcessSteps: WorkingStep[];
  energyMaterialInformationFlow: string;

  // 6. Components and Architecture
  mainComponents: TechComponent[];
  systemArchitecture: string;

  // 7. Materials and Manufacturing
  materialsUsed: string[];
  materialsRationale: string;
  designMethodology: string;
  manufacturingProcess: string;
  assemblyTestingDeployment: string;
  maintenanceRequirements: string[];

  // 8. Applications and Real-World Usage
  whereUsed: string[];
  whoUsesIt: string[];
  industryApplications: IndustryApplication[];
  realWorldExamples: RealWorldExample[];

  // 9. Types and Classification
  classifications: TechClassification[];

  // 10. Advantages
  advantages: string[];

  // 11. Disadvantages and Limitations
  limitations: string[];

  // 12. Safety and Regulations
  safetyRequirements: string[];
  regulatoryStandards: string[];
  ethicalEnvironmentalConsiderations: string;

  // 13. Historical Development
  historyAndOrigin: string;
  historicalEvolution: TimelineMilestone[];

  // 14. Current State
  currentDevelopments: string;
  marketAdoption: string;

  // 15. Future Possibilities
  futurePossibilities: string[];
  openTechnicalChallenges: string[];

  // 16. Learning Path
  learningRoadmap: LearningLevel[];

  // 17. References
  references: AcademicReference[];

  // 18. Research Verification
  verification: ResearchVerification;

  // Backward compatibility fields for UI components
  domainId: string;
  domainName: string;
  inventorOrigins: string;
  overview: string;
  definition: string;
  installationDeployment: string;
  operationProcedure: string;
  environmentalImpact: string;
  economicConsiderations: string;
}

