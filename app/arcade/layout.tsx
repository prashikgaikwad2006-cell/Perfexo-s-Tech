import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "PERFEXO Arcade",
  description: "Lightweight technology games with capped XP rewards inside the PERFEXO platform.",
  path: "/arcade",
  index: false,
});

export default function ArcadeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
