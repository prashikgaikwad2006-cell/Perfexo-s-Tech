import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "A–Z Master Taxonomy",
  description:
    "Browse the complete A–Z taxonomy of technology domains, subdomains and catalogued research topics with live coverage statistics.",
  path: "/taxonomy",
});

export default function TaxonomyLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
