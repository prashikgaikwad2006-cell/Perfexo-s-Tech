import type { Metadata } from "next";
import type { ReactNode } from "react";
import { TECHNOLOGY_DOMAINS, getDomainById } from "@/data/index";
import { buildMetadata } from "@/lib/seo/site";

export function generateStaticParams() {
  return TECHNOLOGY_DOMAINS.map((domain) => ({ domain: domain.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { domain: string };
}): Promise<Metadata> {
  const domain = getDomainById(params.domain);
  const name = domain?.name || "Technology Domain";

  return buildMetadata({
    title: `${name} — Technology Domain`,
    description:
      domain?.description ||
      `Explore the ${name} domain on PERFEXO'S TECH: researched articles, components, applications and future developments.`,
    path: `/technologies/${params.domain}`,
  });
}

export default function DomainLayout({ children }: { children: ReactNode }) {
  // Domain validation stays in the existing page; no UI change here.
  return <>{children}</>;
}
