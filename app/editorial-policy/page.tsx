import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Editorial Policy | PERFEXO'S TECH",
  description: "How PERFEXO'S TECH researches, verifies and updates technology articles.",
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <LegalPage
      title="Editorial Policy"
      intro="Last updated 26 November 2026. Our goal is useful, original and sourced documentation of technology across human history."
      sections={[
        {
          heading: "Research structure",
          paragraphs: [
            "Every full article follows an 18-part research template covering identity, definition, purpose, scientific principles, working mechanism, components, materials, manufacturing, applications, history, advantages, limitations, safety, current state, future, learning paths, references and verification status.",
            "Each record carries a research status, technology readiness level where applicable, and an explicit confidence level rather than presenting speculation as settled fact.",
          ],
        },
        {
          heading: "Sources and verification",
          paragraphs: [
            "References prefer institutional, academic, standards-body and primary sources. We do not fabricate sources, and we do not describe material as peer-reviewed unless a supporting source is identified.",
            "Uncertain or disputed details are called out in the verification section of an article. Corrections are applied to the record and credited through the contact process.",
          ],
        },
        {
          heading: "AI and generated content",
          paragraphs: [
            "ASK PERFEXO provides explanations and study assistance; it does not author encyclopedia articles. Generated answers are not treated as editorial sources.",
            "We do not create filler pages to increase page count. Expansion is driven by the master taxonomy and documented research interest.",
          ],
        },
        {
          heading: "Independence",
          paragraphs: [
            "There are currently no advertisements, sponsorships or paid placements. If monetization is introduced in future, editorial judgments will remain independent and clearly disclosed.",
          ],
        },
      ]}
    />
  );
}
