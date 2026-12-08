import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ALL_TECHNOLOGIES } from "@/data/index";
import { getCanonicalTechnology } from "@/lib/catalog";
import { StructuredData } from "@/components/StructuredData";
import { buildMetadata, siteConfig } from "@/lib/seo/site";

/** Pre-render all known articles without changing the client renderer. */
export function generateStaticParams() {
  return ALL_TECHNOLOGIES.map((tech: any) => ({
    domain: String(tech.primaryDomainId || tech.domainId || "general"),
    slug: String(tech.slug),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ domain: string; slug: string }>;
}): Promise<Metadata> {
  const { domain, slug } = await params;
  const tech = getCanonicalTechnology(slug);

  if (!tech) {
    return buildMetadata({
      title: "Technology Record Not Found",
      description: "This technology has not yet been catalogued on PERFEXO'S TECH.",
      path: `/technologies/${domain}/${slug}`,
      index: false,
    });
  }

  return buildMetadata({
    title: tech.title,
    description: tech.summary,
    path: tech.url,
    image: tech.imageUrl || undefined,
  });
}

export default async function ArticleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ domain: string; slug: string }>;
}) {
  const { slug } = await params;
  const tech = getCanonicalTechnology(slug);

  const articleSchema = tech
    ? {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: tech.title,
        description: tech.summary,
        mainEntityOfPage: `${siteConfig.url}${tech.url}`,
        inLanguage: "en",
        author: {
          "@type": "Organization",
          name: siteConfig.creator,
        },
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
        },
        about: tech.domainName,
        articleSection: tech.era,
        image: tech.imageUrl || undefined,
      }
    : null;

  return (
    <>
      {articleSchema && <StructuredData data={articleSchema} />}
      {children}
    </>
  );
}
