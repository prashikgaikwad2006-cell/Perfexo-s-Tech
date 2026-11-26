import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

// Administrative surfaces must never be indexed.
export const metadata: Metadata = buildMetadata({
  title: "Content Management",
  description: "Internal content management dashboard.",
  path: "/admin",
  index: false,
});

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
