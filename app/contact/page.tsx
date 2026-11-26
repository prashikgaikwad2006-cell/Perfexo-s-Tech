import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Contact | PERFEXO'S TECH",
  description: "Contact the founder of PERFEXO'S TECH for corrections, feedback or account requests.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact"
      intro="PERFEXO'S TECH is created and founded by Gaikwad Prashik."
      sections={[
        {
          heading: "Email",
          paragraphs: [
            "For corrections, research suggestions, feedback, partnership enquiries or account deletion requests, email prashik@perfexostech.com.",
            "Please include the article title or URL when reporting a content issue so it can be reviewed quickly.",
          ],
        },
        {
          heading: "What to expect",
          paragraphs: [
            "We read every message, but response times are not guaranteed. Corrections are reviewed against the sources listed on the relevant article before changes are published.",
            "Do not send passwords, API keys or other secrets by email.",
          ],
        },
      ]}
    />
  );
}
