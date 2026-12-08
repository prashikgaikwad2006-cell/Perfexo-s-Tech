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
  params: Promise<{ domain: string }>;
}): Promise<Metadata> {
  const { domain: domainId } = await params;
  const domain = getDomainById(domainId);
  const name = domain?.name || "Technology Domain";

  return buildMetadata({
    title: `${name} — Technology Domain`,
    description:
      domain?.description ||
      `Explore the ${name} domain on PERFEXO'S TECH: researched articles, components, applications and future developments.`,
    path: `/technologies/${domainId}`,
  });
}

export default function DomainLayout({ children }: { children: ReactNode }) {
  // Domain validation stays in the existing page; no UI change here.
  return <>{children}</>;
}
