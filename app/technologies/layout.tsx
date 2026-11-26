import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Explore Technologies",
  description:
    "Browse 25+ technology domains and 32 in-depth researched articles: how technologies work, their components, history, applications, limitations and future.",
  path: "/technologies",
});

export default function TechnologiesLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
