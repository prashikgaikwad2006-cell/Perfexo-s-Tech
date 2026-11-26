import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "PERFEXO Lab",
  description: "Android apps, web apps, AI projects, games, tools and open-source work from PERFEXO.",
  path: "/lab",
});

export default function LabLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
