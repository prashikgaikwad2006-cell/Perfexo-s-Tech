import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | PERFEXO'S TECH",
  description: "Terms for using the PERFEXO'S TECH encyclopedia and platform features.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="Last updated 26 November 2026. By using PERFEXO'S TECH you agree to these terms."
      sections={[
        {
          heading: "Educational purpose",
          paragraphs: [
            "Articles are provided for learning and reference. They are not professional medical, legal, financial or engineering advice. Always consult a qualified professional for decisions that affect health, safety or money.",
            "Technology status, readiness levels and historical details may change. We aim to be accurate but do not guarantee that every record is complete or current.",
          ],
        },
        {
          heading: "Acceptable use",
          paragraphs: [
            "Do not attempt to abuse rewards, automate claims, probe APIs, scrape aggressively, or submit harmful content. Progression systems are protected server-side and may be reset or restricted where abuse is detected.",
            "You are responsible for the accuracy of any profile information you provide.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            "PERFEXO'S TECH, its branding and its editorial content are created and maintained by Gaikwad Prashik. You may link to pages and quote short excerpts with attribution; bulk reproduction requires permission.",
            "Referenced materials remain the property of their respective authors and publishers.",
          ],
        },
        {
          heading: "Availability and changes",
          paragraphs: [
            "Features may be added, changed or retired as the platform develops. We are not liable for interrupted access or for outcomes based solely on educational content.",
          ],
        },
      ]}
    />
  );
}
