import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Discover Technology Stories",
  description:
    "Editorial stories about the inventions and engineering breakthroughs that changed civilization, from ancient concrete to fusion energy.",
  path: "/discover",
});

export default function DiscoverLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
