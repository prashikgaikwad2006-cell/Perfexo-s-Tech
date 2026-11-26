import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Ask Perfexo",
  description: "Ask technology questions and get explanations with links to PERFEXO encyclopedia articles.",
  path: "/ask",
  index: false,
});

export default function AskLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
