import type { Metadata } from "next";

/**
 * Server-safe site configuration. URL resolution prefers an explicit
 * NEXT_PUBLIC_SITE_URL, then Vercel's build-time URL, then localhost.
 * The site URL is public by design; no secrets belong here.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit && explicit.trim()) return explicit.trim().replace(/\/$/, "");

  const vercel = process.env.VERCEL_URL;
  if (vercel && vercel.trim()) return `https://${vercel.trim().replace(/\/$/, "")}`;

  return "http://localhost:3000";
}

export const siteConfig = {
  name: "PERFEXO'S TECH",
  shortName: "PERFEXO",
  tagline: "The World of Technology, Explained.",
  description:
    "Created & Founded by Gaikwad Prashik. Explore, understand, and classify technologies across human history, from ancient civil engineering to emerging quantum computing and interstellar propulsion.",
  url: resolveSiteUrl(),
  locale: "en_US",
  type: "website" as const,
  image:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  creator: "Gaikwad Prashik",
};

export interface PageSeoOptions {
  title?: string;
  description?: string;
  /** Root-relative path, e.g. "/technologies/mri". */
  path?: string;
  index?: boolean;
  image?: string;
}

/** Builds consistent metadata without touching any rendered UI. */
export function buildMetadata(options: PageSeoOptions = {}): Metadata {
  const path = options.path ?? "/";
  const canonical = `${siteConfig.url}${path}`;
  const title = options.title
    ? `${options.title} | ${siteConfig.name}`
    : `${siteConfig.name} — A Global Technology Encyclopedia`;
  const description = options.description ?? siteConfig.description;
  const image = options.image ?? siteConfig.image;
  const index = options.index ?? true;

  return {
    title,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: path },
    openGraph: {
      type: siteConfig.type,
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.name,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: siteConfig.tagline }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
