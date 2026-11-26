import type { ReactNode } from "react";

/**
 * Invisible JSON-LD block. Rendered by server layouts only so it never
 * alters the locked visual design.
 */
export function StructuredData({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }): ReactNode {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
