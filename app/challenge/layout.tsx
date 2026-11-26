import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Daily Challenge",
  description: "A new technology challenge every day on PERFEXO'S TECH.",
  path: "/challenge",
  index: false,
});

export default function ChallengeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
