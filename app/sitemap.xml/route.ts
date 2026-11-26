import { ALL_TECHNOLOGIES, TECHNOLOGY_DOMAINS } from "@/data/index";
import { siteConfig } from "@/lib/seo/site";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const staticPaths = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/technologies", changefreq: "weekly", priority: "0.9" },
  { path: "/sports", changefreq: "monthly", priority: "0.8" },
  { path: "/taxonomy", changefreq: "monthly", priority: "0.8" },
  { path: "/discover", changefreq: "monthly", priority: "0.7" },
  { path: "/compare", changefreq: "monthly", priority: "0.7" },
  { path: "/learn", changefreq: "monthly", priority: "0.7" },
  { path: "/lab", changefreq: "monthly", priority: "0.6" },
  { path: "/about", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  { path: "/contact", changefreq: "yearly", priority: "0.3" },
  { path: "/editorial-policy", changefreq: "yearly", priority: "0.3" },
];

function urlEntry(loc: string, changefreq: string, priority: string): string {
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}

export function GET() {
  const lastmod = new Date().toISOString();

  const entries = [
    ...staticPaths.map((entry) =>
      urlEntry(`${siteConfig.url}${entry.path}`, entry.changefreq, entry.priority)
    ),
    ...TECHNOLOGY_DOMAINS.map((domain) =>
      urlEntry(`${siteConfig.url}/technologies/${domain.id}`, "monthly", "0.7")
    ),
    ...ALL_TECHNOLOGIES.map((tech: any) => {
      const domainId = tech.primaryDomainId || tech.domainId || "general";
      return urlEntry(
        `${siteConfig.url}/technologies/${domainId}/${tech.slug}`,
        "monthly",
        "0.6"
      );
    }),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
