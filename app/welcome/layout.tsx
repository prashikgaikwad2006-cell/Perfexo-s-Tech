import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

// Cinematic splash is an experience, not a content page.
export const metadata: Metadata = buildMetadata({
  title: "Cinematic Welcome",
  description: "The PERFEXO cinematic introduction screen.",
  path: "/welcome",
  index: false,
});

export default function WelcomeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
