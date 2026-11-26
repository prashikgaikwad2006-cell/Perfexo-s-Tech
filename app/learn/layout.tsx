import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Learn & Study Paths",
  description:
    "Structured learning roadmaps for technologies: foundational, intermediate and advanced topics with recommended resources.",
  path: "/learn",
});

export default function LearnLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
